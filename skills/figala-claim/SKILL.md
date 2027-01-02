---
name: figala-claim
description: Deploy an app to Figala before the user has an account, then hand it over with a claim link. The deployment is private until claimed and is deleted after a few hours without a claim. Use when the user has no Figala account yet or wants to try Figala without signing up, or when a deploy result contains claim_url. A user who has an account signs in first (figala login).
license: MIT
---

# Deploy before sign-in, then claim

A folder can be deployed with nobody signed in. The app runs at its own address, but only the person who claims it can
open it. Without a claim it is deleted after a few hours; the result says when.

**The user has an account already** (they say so, or they ask for "my Figala account" or "my Figala project"): sign in
before you deploy, otherwise the app lands outside their account. `figala login --json` prints a link for the user; after
they approved it run `figala login --continue`, then deploy. Local MCP: the `login` tool, twice.

## 1. Deploy

- Local MCP: `deploy` (no sign-in needed). The result has `deployment_id`, `url` and `claim_url`.
- CLI: `figala deploy --json`. The result has `url`, `claim_url` and `claim_expires_at` (before 0.4.4 run
  `figala claim --json` for the link). The sandbox token goes into `.figala/`, which has its own `.gitignore` (it is not
  committed).
- Local MCP: wait with `deployment_status` (`wait_seconds: 50`) until `live`; it returns `claim_url` again.
- The address answers 403 until the claim, for you too. That is expected: check the app with `logs`.

Limits before sign-in: a small app and a small Postgres database, no custom domain, no email, a daily limit per network
address. Sign in for more (`figala login`). A `figala.toml` applies within the same limits from CLI 0.3.0 (one service,
one Postgres, variables); `config.warnings` in the result lists what waits for the sign-in. Tell the user about those.

## 2. Hand it over

1. Give the user `claim_url` exactly as it came, and say what it does: it opens Figala, they sign in (email, GitHub
   or Google), check where the request came from, and accept. The app then moves into their own account.
2. Do it as soon as you have the link, also while the app is still being built. It works once, as long as the app waits
   (`claim_expires_at`). Deploying again gives the same link. A new one (`figala claim`) cancels the previous one, so ask
   for it only when the old one has expired.
3. `figala claim --wait` waits until the user has claimed it. `figala claim --status` only reads the state
   (`active`, `claimed`, `expired`).
4. Never open the link yourself, never send it to anyone else: whoever accepts it gets the app.

## 3. After the claim

- The sandbox token stops working. The CLI is not signed in by the claim: run `figala login` (it prints a link for the
  user). The next `figala deploy` in the folder updates the claimed project; do not pass `--project` with a new name, use
  `figala rename <name>`.
- The project now belongs to the user's personal organization as a free project (no card; it counts toward the user's 3
  active free projects). It goes public by itself after a short content check. On the claim page the user can choose its
  address (`<name>.figala.app`); the old `sb-` address redirects for 30 days. Later `figala rename <name>` changes it
  (once every 30 days).
