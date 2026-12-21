const StellarSdk = require('@stellar/stellar-sdk');

const server = new StellarSdk.Horizon.Server('https://horizon-testnet.stellar.org');
const networkPassphrase = StellarSdk.Networks.TESTNET;

async function enableRegulatedFlags(issuerSecret) {
  const pair = StellarSdk.Keypair.fromSecret(issuerSecret);
  const acc = await server.loadAccount(pair.publicKey());

  // TODO(1): Add AuthClawbackEnabledFlag in addition to AuthRequiredFlag and AuthRevocableFlag
  const flags = StellarSdk.AuthRequiredFlag | StellarSdk.AuthRevocableFlag;
  const tx = new StellarSdk.TransactionBuilder(acc, { fee: StellarSdk.BASE_FEE, networkPassphrase })
    .addOperation(StellarSdk.Operation.setOptions({ setFlags: flags }))
    .setTimeout(180)
    .build();
  tx.sign(pair);
  return server.submitTransaction(tx);
}

async function setTrustlineAuth(issuerSecret, userPublicKey, assetCode, authorize) {
  // TODO(2): Implement using Operation.setTrustLineFlags with flags.authorized
  throw new Error('Not implemented: setTrustlineAuth');
}

async function clawbackTokens(issuerSecret, fromPublicKey, assetCode, amount) {
  // TODO(3): Implement using Operation.clawback({ asset, from, amount })
  throw new Error('Not implemented: clawbackTokens');
}

module.exports = { enableRegulatedFlags, setTrustlineAuth, clawbackTokens };
