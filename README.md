# GamelanPay — Nusantara Remittance on Stellar Testnet

**Docs:** [FAQ](FAQ.md) · [AGENTS.md](AGENTS.md) · [CHANGELOG](CHANGELOG.md)


Built for **Stellar Hacks: Full Orbit** (DoraHacks). Send value across the Indonesian archipelago like a gamelan strike — fast, cheap, final on Stellar.

## What works (live testnet, no mocks)
- **Live network panel** — latest ledger sequence + fee stats from Horizon testnet (`horizon-testnet.stellar.org`).
- **Create + fund wallet** — Ed25519 keypair generated in the browser, funded by Friendbot with test XLM.
- **Real signed payments** — Stellar SDK `TransactionBuilder` + `Operation.payment`, memo-tagged archipelago route (Jakarta → Surabaya, Makassar → Jayapura, …), submitted to Horizon testnet; settled tx hash shown.
- **Account lookup** — balances + sequence for any testnet public key.

## Run
Static single file, no build step:
```bash
python3 -m http.server 8000   # then open http://localhost:8000
```
The Stellar SDK loads from esm.sh CDN; Horizon/Friendbot are public testnet endpoints.

## Safety
Testnet only — test XLM has no value. Secrets are generated client-side and never sent anywhere except as a signature on the submitted transaction. Never paste a mainnet secret into a web page.

## Why Stellar for Nusantara remittance
3–5s finality, sub-cent fees, built-in path payments — micro-remittances to island communities where the nearest bank branch is a boat ride away.

## Testnet proof (19 Dec 2026)
- Payment 12.5 XLM, memo `Jakarta->Surabaya`, ledger 6332934
- Tx: https://horizon-testnet.stellar.org/transactions/397eb74fa4d4d99b389d7b3ef8607888ab94e811258ac8f410c1d1ec6f0be2ba
- From `GC7SRHXDEOITVRV3PMGG5IAIKBQ2I3G6C4NLRXRQVSVQAY6OGNRQFWBX` to `GDJNHTU5FFDKTQMWWFCMLXTWKWUTCZVPJQVJMIOEMLYCEJBEP3BHTXMB`

Docs: [Architecture](docs/ARCHITECTURE.md) · [FAQ](FAQ.md) · [AGENTS.md](AGENTS.md) · [CHANGELOG](CHANGELOG.md)

**Docs:** [Development guide](docs/DEVELOPMENT.md)

**Docs:** [Troubleshooting](docs/TROUBLESHOOTING.md)
