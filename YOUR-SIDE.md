# What you need to do (your side)

Agent builds the code. You only do GitHub + (later) Stripe / Marketplace.

## Today (required to go live)

1. **Confirm the GitHub repo exists**  
   Expected: `https://github.com/dmytropaduchak/simple-workflow-risk`  
   If create/push failed, run:
   ```bash
   cd ~/Documents/GITHUB/freelance/simple-workflow-risk
   gh auth login   # only if gh is logged out
   gh repo create dmytropaduchak/simple-workflow-risk --public --source=. --remote=origin --push
   ```

2. **Create a release tag** (Marketplace needs a release):
   ```bash
   cd ~/Documents/GITHUB/freelance/simple-workflow-risk
   git tag v0.1.0
   git push origin v0.1.0
   gh release create v0.1.0 --title "v0.1.0" --notes "First free release: warn-only workflow risk scan."
   ```

3. **Publish to GitHub Marketplace** (from the release UI):
   - Open the release → **Publish this Action to the GitHub Marketplace**
   - Accept terms, pick category **Security** / CI
   - Use branding from `action.yml` (shield / blue)
   - Publish

4. **Optional: demo** — open a PR on this repo (or a test repo) that changes a workflow and check the sticky comment appears.

## Later (money — not required for v0.1)

5. **Stripe Payment Link** for Pro (`fail-on` enforced + license) — when Free has installs.  
6. **Screenshots** for Marketplace (PR comment, job summary, annotations).  
7. Do **not** use Lemon; Stripe only.

## Naming rule (suite)

| Product | Repo / Action name |
| --- | --- |
| This one | `simple-workflow-risk` |
| Next ideas | `simple-secret-diff`, `simple-actions-cost`, … |

Always `simple-<thing>`.
