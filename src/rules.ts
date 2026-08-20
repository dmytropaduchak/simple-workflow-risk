export type Severity = "high" | "medium" | "low";

export type Finding = {
  ruleId: string;
  severity: Severity;
  title: string;
  detail: string;
  file: string;
  line?: number;
  docsUrl?: string;
};

const UNPINNED_USES =
  /^\s*uses:\s*['"]?([^@\s'"]+)@(main|master|latest|v\d+)['"]?\s*$/i;
const CURL_PIPE =
  /curl\s+[^\n|]*\|\s*(?:sudo\s+)?(?:bash|sh)\b/i;
const WRITE_ALL = /permissions:\s*write-all\b/i;
const SCRIPT_INJECTION =
  /\$\{\{\s*github\.event\.(?:issue|pull_request|comment|discussion|review)\.[^}]+\}\}/i;

function lineNumber(content: string, index: number): number {
  return content.slice(0, index).split(/\r?\n/).length;
}

function findLineMatching(content: string, re: RegExp): number | undefined {
  const lines = content.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    if (re.test(lines[i])) return i + 1;
  }
  return undefined;
}

export function scanWorkflow(file: string, content: string): Finding[] {
  const findings: Finding[] = [];

  if (/^\s*on:\s*pull_request_target\b/m.test(content) || /pull_request_target:/.test(content)) {
    findings.push({
      ruleId: "pull-request-target",
      severity: "high",
      title: "Uses pull_request_target",
      detail:
        "pull_request_target runs with elevated privileges. Combined with checkout of PR code this is a common supply-chain risk.",
      file,
      line: findLineMatching(content, /pull_request_target/),
      docsUrl:
        "https://securitylab.github.com/resources/github-actions-preventing-pwn-requests/",
    });
  }

  const lines = content.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const match = lines[i].match(UNPINNED_USES);
    if (!match) continue;
    findings.push({
      ruleId: "unpinned-action",
      severity: "medium",
      title: `Unpinned action ${match[1]}@${match[2]}`,
      detail:
        "Pin third-party actions to a full commit SHA (or at least a release tag you trust and review).",
      file,
      line: i + 1,
      docsUrl:
        "https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions#using-third-party-actions",
    });
  }

  if (SCRIPT_INJECTION.test(content)) {
    findings.push({
      ruleId: "script-injection",
      severity: "high",
      title: "Possible script injection in run step",
      detail:
        "Interpolating untrusted github.event.* fields into run: scripts can execute attacker-controlled shell.",
      file,
      line: findLineMatching(content, SCRIPT_INJECTION),
      docsUrl:
        "https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions#understanding-the-risk-of-script-injections",
    });
  }

  if (CURL_PIPE.test(content)) {
    const idx = content.search(CURL_PIPE);
    findings.push({
      ruleId: "curl-pipe-shell",
      severity: "high",
      title: "curl | bash (or sh) pattern",
      detail: "Piping remote scripts into a shell downloads and runs unreviewed code in CI.",
      file,
      line: idx >= 0 ? lineNumber(content, idx) : undefined,
    });
  }

  if (WRITE_ALL.test(content)) {
    findings.push({
      ruleId: "permissions-write-all",
      severity: "medium",
      title: "permissions: write-all",
      detail: "Prefer least-privilege job permissions instead of write-all.",
      file,
      line: findLineMatching(content, WRITE_ALL),
      docsUrl:
        "https://docs.github.com/en/actions/security-for-github-actions/security-guides/automatic-token-authentication#modifying-the-permissions-for-the-github_token",
    });
  }

  return findings;
}
