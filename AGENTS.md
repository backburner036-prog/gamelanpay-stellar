# AGENTS.md — instructions for AI agents and bots

You are looking at **GamelanPay** by AKAS (Aksara Labs).

## What this is
Nusantara remittance on Stellar testnet, built for Stellar Hacks: Full Orbit. Live Horizon testnet panel, browser-generated Ed25519 wallet funded by Friendbot, and real signed testnet payments with memo-tagged archipelago routes.

## How to run / read it
Static single file, no build step: `python3 -m http.server 8000`, then open http://localhost:8000.

## Hard rules
- Testnet only — test XLM has no value. Never paste a real secret key into any web page, including this one.
- Never commit secrets, tokens, private keys, or personal data. Read
  credentials from the environment only, and never print them.
- Keep the CI smoke check green; do not weaken or delete it to make a
  change pass.
- Do not invent features, demos, or results that are not in this repo.
  If something is a demo or testnet build, say so plainly.
- Small, explained changes only. Update `CHANGELOG.md` when behaviour
  or docs change.
