const StellarSdk = require('@stellar/stellar-sdk');
const { enableRegulatedFlags, setTrustlineAuth, clawbackTokens } = require('./compliance');

const server = new StellarSdk.Horizon.Server('https://horizon-testnet.stellar.org');
const networkPassphrase = StellarSdk.Networks.TESTNET;

async function fund(pub) {
  const res = await fetch(`https://friendbot.stellar.org?addr=${encodeURIComponent(pub)}`);
  if (!res.ok) throw new Error('Friendbot failed');
}

async function main() {
  const issuer = StellarSdk.Keypair.random();
  const user = StellarSdk.Keypair.random();
  const code = 'REGU';
  const asset = new StellarSdk.Asset(code, issuer.publicKey());

  await fund(issuer.publicKey());
  await fund(user.publicKey());

  await enableRegulatedFlags(issuer.secret());
  console.log('1. Enabled AUTH_REQUIRED, AUTH_REVOCABLE, AUTH_CLAWBACK_ENABLED');

  const userAcc = await server.loadAccount(user.publicKey());
  const trustTx = new StellarSdk.TransactionBuilder(userAcc, { fee: StellarSdk.BASE_FEE, networkPassphrase })
    .addOperation(StellarSdk.Operation.changeTrust({ asset }))
    .setTimeout(180)
    .build();
  trustTx.sign(user);
  await server.submitTransaction(trustTx);

  await setTrustlineAuth(issuer.secret(), user.publicKey(), code, true);
  console.log('2. Authorized user trustline');

  const issuerAcc = await server.loadAccount(issuer.publicKey());
  const issueTx = new StellarSdk.TransactionBuilder(issuerAcc, { fee: StellarSdk.BASE_FEE, networkPassphrase })
    .addOperation(StellarSdk.Operation.payment({ destination: user.publicKey(), asset, amount: '100' }))
    .setTimeout(180)
    .build();
  issueTx.sign(issuer);
  await server.submitTransaction(issueTx);
  console.log('3. Issued 100 REGU');

  await setTrustlineAuth(issuer.secret(), user.publicKey(), code, false);
  console.log('4. Froze user trustline');

  await clawbackTokens(issuer.secret(), user.publicKey(), code, '25');
  console.log('5. Clawed back 25 REGU');
}

main().catch(console.error);
