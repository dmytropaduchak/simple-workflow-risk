# What you need to do (your side)

Repo: https://github.com/dmytropaduchak/simple-workflow-risk  
Release: https://github.com/dmytropaduchak/simple-workflow-risk/releases/tag/v0.1.0  

There is **no “Publish” button on an already-created release page**. That is normal.

---

## How Marketplace publish actually works

GitHub only shows the Marketplace option when you **draft a new release** (or edit a release), after opening `action.yml`.

### Steps

1. Open **`action.yml` on GitHub**  
   https://github.com/dmytropaduchak/simple-workflow-risk/blob/main/action.yml  

2. Look for a blue banner: **“Publish this Action to the GitHub Marketplace”** → click **Draft a release**.  
   If there is no banner: use  
   https://github.com/dmytropaduchak/simple-workflow-risk/releases/new  

3. On the draft form, check **Publish this Action to the GitHub Marketplace**.  
   - If the checkbox is **greyed out**: click the link to accept the **GitHub Marketplace Developer Agreement**, then come back.  
   - Publishing also needs **2FA** on your GitHub account.

4. Pick **Primary category** (Security or Continuous integration).

5. Tag: use a **new** tag, e.g. `v0.1.1` (do not reuse `v0.1.0` if it already exists).  
   Title: `v0.1.1`  
   Description (simple):  
   `Warn on risky workflow patterns: unpinned actions, pull_request_target, script injection, curl|bash, permissions write-all.`

6. Click **Publish release**.

After that, the Action listing appears on Marketplace (usually quickly).

---

## Why you did not see a button on v0.1.0

`v0.1.0` was created with `gh release create` from the CLI. That path does **not** offer the Marketplace checkbox. Marketplace is a **UI checkbox on Draft/Edit release**, not a post-publish button.

---

## Later (money)

Stripe Payment Link for Pro (`fail-on`). No Lemon.

## Naming

Suite prefix: `simple-*` → this repo is `simple-workflow-risk`.
