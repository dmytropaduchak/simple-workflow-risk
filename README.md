# simple-workflow-risk

Part of the **`simple-*`** GitHub Actions suite.

Warns on risky GitHub Actions workflow patterns:

- unpinned actions (`@main`, `@master`, `@latest`, `@v1`)
- `pull_request_target`
- script injection via `github.event.*` in `run:`
- `curl | bash` / `curl | sh`
- `permissions: write-all`

Free tier: **comment + annotations, job stays green** (`fail-on: none`).

## Usage

```yaml
name: Workflow risk
on:
  pull_request:
  push:
    paths:
      - ".github/workflows/**"

permissions:
  contents: read
  pull-requests: write

jobs:
  simple-workflow-risk:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: dmytropaduchak/simple-workflow-risk@v0.1.0
        with:
          github-token: ${{ secrets.GITHUB_TOKEN }}
          # fail-on: none   # default — Pro later: medium | high
```

## Inputs

| Input | Default | Description |
| --- | --- | --- |
| `github-token` | `${{ github.token }}` | For sticky PR comments |
| `fail-on` | `none` | `none` warn only; `medium` / `high` fail (ready for Pro) |
| `workflow-path` | `.github/workflows` | Where to scan |

## Privacy

Runs on **your** GitHub-hosted runner. Workflow YAML is read locally. Nothing is sent to our servers in v0.1.

## Suite naming

All products use the `simple-` prefix, e.g. `simple-workflow-risk`, later `simple-secret-diff`, `simple-actions-cost`.

## Develop

```bash
npm install
npm run build
```

Commit `dist/` — Actions load `dist/index.js`.
