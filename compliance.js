const StellarSdk = require('@stellar/stellar-sdk');

const server = new StellarSdk.Horizon.Server('https://horizon-testnet.stellar.org');
const networkPassphrase = StellarSdk.Networks.TESTNET;

async function enableRegulatedFlags(issuerSecret) {
  const pair = StellarSdk.Keypair.fromSecret(issuerSecret);
  const acc = await server.loadAccount(pair.publicKey());

  const flags =
    StellarSdk.AuthRequiredFlag |
    StellarSdk.AuthRevocableFlag |
    StellarSdk.AuthClawbackEnabledFlag;

  const tx = new StellarSdk.TransactionBuilder(acc, { fee: StellarSdk.BASE_FEE, networkPassphrase })
    .addOperation(StellarSdk.Operation.setOptions({ setFlags: flags }))
    .setTimeout(180)
    .build();
  tx.sign(pair);
  return server.submitTransaction(tx);
}

async function setTrustlineAuth(issuerSecret, userPublicKey, assetCode, authorize) {
  const issuer = StellarSdk.Keypair.fromSecret(issuerSecret);
  const acc = await server.loadAccount(issuer.publicKey());
  const asset = new StellarSdk.Asset(assetCode, issuer.publicKey());

  const tx = new StellarSdk.TransactionBuilder(acc, { fee: StellarSdk.BASE_FEE, networkPassphrase })
    .addOperation(StellarSdk.Operation.setTrustLineFlags({
      trustor: userPublicKey,
      asset,
      flags: { authorized: Boolean(authorize) }
    }))
    .setTimeout(180)
    .build();
  tx.sign(issuer);
  return server.submitTransaction(tx);
}

async function clawbackTokens(issuerSecret, fromPublicKey, assetCode, amount) {
  const issuer = StellarSdk.Keypair.fromSecret(issuerSecret);
  const acc = await server.loadAccount(issuer.publicKey());
  const asset = new StellarSdk.Asset(assetCode, issuer.publicKey());

  const tx = new StellarSdk.TransactionBuilder(acc, { fee: StellarSdk.BASE_FEE, networkPassphrase })
    .addOperation(StellarSdk.Operation.clawback({
      asset,
      from: fromPublicKey,
      amount: String(amount)
    }))
    .setTimeout(180)
    .build();
  tx.sign(issuer);
  return server.submitTransaction(tx);
}

module.exports = { enableRegulatedFlags, setTrustlineAuth, clawbackTokens };
