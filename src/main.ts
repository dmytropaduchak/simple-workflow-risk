import * as fs from "node:fs";
import * as path from "node:path";
import * as core from "@actions/core";
import * as github from "@actions/github";
import { scanWorkflow, type Finding } from "./rules";

const MARKER = "<!-- simple-workflow-risk -->";

function listWorkflowFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".yml") || name.endsWith(".yaml"))
    .map((name) => path.join(dir, name));
}

function formatFindings(findings: Finding[]): string {
  if (findings.length === 0) {
    return [
      MARKER,
      "## Simple Workflow Risk",
      "",
      "No risky workflow patterns found in scanned files.",
      "",
      "_Free scan · suite prefix `simple-`_",
    ].join("\n");
  }

  const rows = findings
    .map((f) => {
      const loc = f.line ? `${f.file}:${f.line}` : f.file;
      const docs = f.docsUrl ? ` ([docs](${f.docsUrl}))` : "";
      return `| ${f.severity} | \`${f.ruleId}\` | ${loc} | ${f.title}${docs} |`;
    })
    .join("\n");

  return [
    MARKER,
    "## Simple Workflow Risk",
    "",
    `Found **${findings.length}** issue(s). Free tier warns only (job stays green).`,
    "",
    "| Severity | Rule | Location | Detail |",
    "| --- | --- | --- | --- |",
    rows,
    "",
    "_Part of the `simple-*` Actions suite · Pro fail-gate coming later (Stripe)_",
  ].join("\n");
}

async function upsertPrComment(token: string, body: string): Promise<void> {
  const { context } = github;
  if (context.eventName !== "pull_request" && context.eventName !== "pull_request_target") {
    core.info("Not a pull_request event — skipping PR comment.");
    return;
  }

  const octokit = github.getOctokit(token);
  const issue_number = context.payload.pull_request?.number;
  if (!issue_number) return;

  const { data: comments } = await octokit.rest.issues.listComments({
    ...context.repo,
    issue_number,
  });

  const existing = comments.find((c) => c.body?.includes(MARKER));
  if (existing) {
    await octokit.rest.issues.updateComment({
      ...context.repo,
      comment_id: existing.id,
      body,
    });
    return;
  }

  await octokit.rest.issues.createComment({
    ...context.repo,
    issue_number,
    body,
  });
}

async function run(): Promise<void> {
  const token = core.getInput("github-token") || process.env.GITHUB_TOKEN || "";
  const failOn = (core.getInput("fail-on") || "none").toLowerCase();
  const workflowPath = core.getInput("workflow-path") || ".github/workflows";

  const files = listWorkflowFiles(workflowPath);
  core.info(`Scanning ${files.length} workflow file(s) under ${workflowPath}`);

  const findings: Finding[] = [];
  for (const file of files) {
    const content = fs.readFileSync(file, "utf8");
    findings.push(...scanWorkflow(file, content));
  }

  const summary = formatFindings(findings);
  await core.summary.addRaw(summary, true).write();

  for (const f of findings) {
    const msg = `${f.title} (${f.ruleId})`;
    if (f.severity === "high") core.error(msg, { file: f.file, startLine: f.line });
    else core.warning(msg, { file: f.file, startLine: f.line });
  }

  if (token) {
    try {
      await upsertPrComment(token, summary);
    } catch (err) {
      core.warning(`Could not post PR comment: ${err instanceof Error ? err.message : String(err)}`);
    }
  }

  core.setOutput("finding-count", String(findings.length));

  const shouldFail =
    failOn === "high"
      ? findings.some((f) => f.severity === "high")
      : failOn === "medium"
        ? findings.some((f) => f.severity === "high" || f.severity === "medium")
        : false;

  if (shouldFail) {
    core.setFailed(`simple-workflow-risk: ${findings.length} finding(s) (fail-on=${failOn})`);
  } else {
    core.info(`Done. ${findings.length} finding(s). fail-on=${failOn} (job continues).`);
  }
}

run().catch((err) => {
  core.setFailed(err instanceof Error ? err.message : String(err));
});
