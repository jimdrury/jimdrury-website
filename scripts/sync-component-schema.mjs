import { spawnSync } from "node:child_process";

const PRODUCTION_BRANCH = "main";
const PACKAGE_NAME = "jimdrury-website";
const REPOSITORY = "jimdrury/jimdrury-website";

const isCiRun = () => process.env.CI === "1" || process.env.CI === "true";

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

const readHeadSha = () => {
  const result = spawnSync("git", ["rev-parse", "HEAD"], {
    encoding: "utf8",
  });

  if (result.status !== 0) {
    return undefined;
  }

  return result.stdout.trim();
};

const readDeploymentTarget = () => {
  const rawTargets = process.env.VERCEL_DEPLOYMENT_TARGETS;

  if (!rawTargets) {
    return undefined;
  }

  const targets = JSON.parse(rawTargets);
  return targets[PACKAGE_NAME] ?? Object.values(targets)[0];
};

const readGitHubBranchesForHead = async () => {
  const sha = readHeadSha();

  if (!sha) {
    return [];
  }

  const response = await fetch(
    `https://api.github.com/repos/${REPOSITORY}/commits/${sha}/branches-where-head`,
    {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "jimdrury-website-schema-sync",
      },
    },
  );

  if (!response.ok) {
    throw new Error(
      `GitHub returned ${response.status} while resolving branches for ${sha}.`,
    );
  }

  const branches = await response.json();
  return branches.map((branch) => branch.name);
};

const productionSignals = async () => ({
  deploymentTarget: readDeploymentTarget(),
  gitBranch: readGitBranch(),
  githubBranches: await readGitHubBranchesForHead(),
  githubRef: process.env.GITHUB_REF,
  githubRefName: process.env.GITHUB_REF_NAME,
  vercelEnv: process.env.VERCEL_ENV,
  vercelGitCommitRef: process.env.VERCEL_GIT_COMMIT_REF,
});

const isProductionRun = (signals) =>
  signals.vercelGitCommitRef === PRODUCTION_BRANCH ||
  signals.githubRef === `refs/heads/${PRODUCTION_BRANCH}` ||
  signals.githubRefName === PRODUCTION_BRANCH ||
  signals.githubBranches.includes(PRODUCTION_BRANCH) ||
  signals.vercelEnv === "production" ||
  signals.deploymentTarget === "production";

const signals = await productionSignals();

console.log("Schema sync signals:", {
  ci: process.env.CI ?? null,
  deploymentTarget: signals.deploymentTarget ?? null,
  gitBranch: signals.gitBranch ?? null,
  githubBranches: signals.githubBranches,
  githubRef: signals.githubRef ?? null,
  githubRefName: signals.githubRefName ?? null,
  vercelEnv: signals.vercelEnv ?? null,
  vercelGitCommitRef: signals.vercelGitCommitRef ?? null,
});

if (!isCiRun() || !isProductionRun(signals)) {
  console.log(
    "Skipping schema apply because this run is not a production/main CI run.",
  );
  process.exit(0);
}

const result = spawnSync("pnpm", ["schema:apply"], {
  stdio: "inherit",
});

process.exit(result.status ?? 1);
