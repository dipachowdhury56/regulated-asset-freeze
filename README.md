# 08. Regulated Asset Freeze & Clawback

> **Status:** Incomplete / Starter Project (Intentional TODOs for developers to complete)  
> **Network:** Stellar Testnet (`https://horizon-testnet.stellar.org`)  
> **Faucet:** `https://friendbot.stellar.org?addr=<PUBLIC_KEY>`

## Overview
Compliance utility module for managing authorized trustlines and clawbacks on Stellar regulated assets.

## Project Structure
- `compliance.js`
- `package.json`

## Setup & Run
```bash
npm install
node -e "console.log(Object.keys(require('./compliance')))"
```

## Incomplete Parts / Known Issues (Developer Tasks)
Please inspect the codebase and resolve the following items to complete this project:

1. **Enable clawback flag** — `compliance.js`
   - Bitwise-OR `StellarSdk.AuthClawbackEnabledFlag` inside `enableRegulatedFlags`.
2. **Implement `setTrustlineAuth`** — `compliance.js`
   - Call `Operation.setTrustLineFlags` to authorize or freeze a holder trustline.
3. **Implement `clawbackTokens`** — `compliance.js`
   - Call `Operation.clawback` to reclaim tokens from a flagged account.
4. **Add end-to-end Testnet demo script** — `demo.js`
   - Write a runnable script testing issue -> approve -> transfer -> freeze -> clawback.

## Optional Stretch Goals
- Expose actions via a basic admin web panel
