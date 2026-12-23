import { spawnSync } from "node:child_process";

const PRODUCTION_BRANCH = "main";
const PACKAGE_NAME = "jimdrury-website";

const readGitBranch = () => {
  const result = spawnSync("git", ["rev-parse", "--abbrev-ref", "HEAD"], {
    encoding: "utf8",
  });

  if (result.status !== 0) {
    return undefined;
  }

  const branch = result.stdout.trim();
  return branch === "HEAD" ? undefined : branch;
};

const readDeploymentTarget = () => {
  const rawTargets = process.env.VERCEL_DEPLOYMENT_TARGETS;

  if (!rawTargets) {
    return undefined;
  }

  const targets = JSON.parse(rawTargets);
  return targets[PACKAGE_NAME] ?? Object.values(targets)[0];
};

const productionSignals = () => ({
  deploymentTarget: readDeploymentTarget(),
  gitBranch: readGitBranch(),
  githubRef: process.env.GITHUB_REF,
  githubRefName: process.env.GITHUB_REF_NAME,
  vercelEnv: process.env.VERCEL_ENV,
  vercelGitCommitRef: process.env.VERCEL_GIT_COMMIT_REF,
});

const isProductionRun = (signals) =>
  signals.vercelGitCommitRef === PRODUCTION_BRANCH ||
  signals.githubRef === `refs/heads/${PRODUCTION_BRANCH}` ||
  signals.githubRefName === PRODUCTION_BRANCH ||
  signals.gitBranch === PRODUCTION_BRANCH ||
  signals.vercelEnv === "production" ||
  signals.deploymentTarget === "production";

const signals = productionSignals();

console.log("Schema sync signals:", {
  ci: process.env.CI ?? null,
  deploymentTarget: signals.deploymentTarget ?? null,
  gitBranch: signals.gitBranch ?? null,
  githubRef: signals.githubRef ?? null,
  githubRefName: signals.githubRefName ?? null,
  vercelEnv: signals.vercelEnv ?? null,
  vercelGitCommitRef: signals.vercelGitCommitRef ?? null,
});

if (process.env.CI !== "1" || !isProductionRun(signals)) {
  console.log(
    "Skipping schema apply because this run is not a production/main CI run.",
  );
  process.exit(0);
}

const result = spawnSync("pnpm", ["schema:apply"], {
  stdio: "inherit",
});

process.exit(result.status ?? 1);
