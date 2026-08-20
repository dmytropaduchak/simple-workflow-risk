# simple-workflow-risk

Scans your GitHub Actions workflows for common security mistakes and reports them on the pull request. It runs on the GitHub runner, reads workflow YAML locally, and does not send your code to an external service.

Use it to catch risky CI patterns before they land on `main`.

## What it checks

- unpinned actions (`@main`, `@master`, `@latest`, `@v1`)
- `pull_request_target`
- script injection via `github.event.*` in `run:`
- `curl | bash` / `curl | sh`
- `permissions: write-all`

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
      - uses: dmytropaduchak/simple-workflow-risk@v0.1.1
        with:
          github-token: ${{ secrets.GITHUB_TOKEN }}
```

## Inputs

| Input | Default | Description |
| --- | --- | --- |
| `github-token` | `${{ github.token }}` | Token used to post sticky PR comments |
| `fail-on` | `none` | `none` warn only; `medium` / `high` fail the job |
| `workflow-path` | `.github/workflows` | Directory that contains workflow YAML files |

## Develop

```bash
npm install
npm run build
```

Commit `dist/` — Actions load `dist/index.js`.
