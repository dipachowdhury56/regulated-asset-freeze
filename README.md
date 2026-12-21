# Regulated Asset Freeze & Clawback

A compliance utility module and runnable **Stellar Testnet** demo showcasing issuer authorization flags (`AUTH_REQUIRED`, `AUTH_REVOCABLE`, `AUTH_CLAWBACK_ENABLED`), trustline authorization/freezing, and token clawbacks.

## Features
- Enables `AuthRequiredFlag`, `AuthRevocableFlag`, and `AuthClawbackEnabledFlag` on an issuer account
- Authorizes or freezes user trustlines via `Operation.setTrustLineFlags`
- Reclaims regulated tokens via `Operation.clawback`
- Includes `demo.js` executing the full lifecycle on Testnet (enable flags → trustline → authorize → issue → freeze → clawback)

## Project Structure
- `compliance.js` — Reusable compliance helper module
- `demo.js` — End-to-end Stellar Testnet demo script
- `package.json` — Project dependencies

## Setup & Run
```bash
npm install
node demo.js
```

## Module Exports (`compliance.js`)
- `enableRegulatedFlags(issuerSecret)`
- `setTrustlineAuth(issuerSecret, userPublicKey, assetCode, authorize)`
- `clawbackTokens(issuerSecret, fromPublicKey, assetCode, amount)`

## Network
- **Horizon:** `https://horizon-testnet.stellar.org`
- **Faucet:** `https://friendbot.stellar.org`
