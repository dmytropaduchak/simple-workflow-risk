# What you need to do (your side)

Repo is already live: https://github.com/dmytropaduchak/simple-workflow-risk  
Release: https://github.com/dmytropaduchak/simple-workflow-risk/releases/tag/v0.1.0  
Local clone: `~/Documents/GITHUB/freelance/simple-workflow-risk`

Agent built the Action. You only finish GitHub Marketplace (and Stripe later).

---

## Do now (Marketplace)

1. Open the release:  
   https://github.com/dmytropaduchak/simple-workflow-risk/releases/tag/v0.1.0

2. Click **Publish this Action to the GitHub Marketplace** (button on the release page).

3. Accept the Marketplace terms if asked.

4. Fill listing:
   - **Primary category:** Security / Continuous integration (whatever GitHub offers closest to Security)
   - **Icon / color:** already set in `action.yml` (shield / blue)
   - Short description: warn on risky workflow patterns

5. Publish.

6. Optional smoke test — on any repo:
   ```yaml
   - uses: dmytropaduchak/simple-workflow-risk@v0.1.0
     with:
       github-token: ${{ secrets.GITHUB_TOKEN }}
   ```
   Open a PR that touches `.github/workflows` and confirm the sticky comment.

---

## Later (money — not for v0.1)

7. Stripe Payment Link for Pro (`fail-on` enforced). No Lemon.  
8. Add 2–3 Marketplace screenshots (PR comment, annotations, job summary).

---

## Naming rule (suite)

| Product | Name |
| --- | --- |
| This | `simple-workflow-risk` |
| Next | `simple-secret-diff`, `simple-actions-cost`, … |

Always **`simple-<thing>`**.
