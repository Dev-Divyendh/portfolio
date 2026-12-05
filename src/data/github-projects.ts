import { readFile } from 'node:fs/promises';

export const githubOwner = 'Dev-Divyendh';
export const githubProjectsFileVariable = 'PORTFOLIO_GITHUB_PROJECTS_FILE';
export const repositoryNamePattern = /^(?!\.{1,2}$)[\w.-]{1,100}$/;

const ownerKey = githubOwner.toLowerCase();
const nonProjectNames = new Set([
  ownerKey,
  `${ownerKey}.github.io`,
  'my-personal-website',
  'personal-website',
  'portfolio',
]);

export function repositoryKey(url: string): string | undefined {
  try {
    const { hostname, pathname, protocol } = new URL(url);
    if (hostname !== 'github.com' || protocol !== 'https:') return;
    const [, owner, name] = pathname.split('/');
    if (owner?.toLowerCase() !== ownerKey || !name) return;

    const key = decodeURIComponent(name).replace(/\.git$/i, '').toLowerCase();
    return repositoryNamePattern.test(key) ? key : undefined;
  } catch {
    return undefined;
  }
}

export function excludedRepositoryNames(curatedUrls: readonly string[]): Set<string> {
  const excluded = new Set(nonProjectNames);
  for (const url of curatedUrls) {
    const key = repositoryKey(url);
    if (key) excluded.add(key);
  }
  return excluded;
}

type DiscoveredProject = { title: string; repository: string; description: string };

export async function readGithubProjects(
  curatedUrls: readonly string[],
  snapshotPath = process.env[githubProjectsFileVariable],
): Promise<DiscoveredProject[]> {
  if (!snapshotPath) return [];

  const snapshot = JSON.parse(await readFile(snapshotPath, 'utf8'));
  if (snapshot?.owner !== githubOwner || !Array.isArray(snapshot.repositories)) {
    throw new Error('Invalid public GitHub project snapshot.');
  }

  const excluded = excludedRepositoryNames(curatedUrls);
  const projects: DiscoveredProject[] = [];
  for (const entry of snapshot.repositories) {
    if (typeof entry?.name !== 'string' || !repositoryNamePattern.test(entry.name)
      || typeof entry.description !== 'string') {
      throw new Error('Invalid repository entry in the public GitHub project snapshot.');
    }

    const key = entry.name.toLowerCase();
    if (excluded.has(key)) continue;
    excluded.add(key);
    projects.push({
      title: entry.name.replace(/[-_]+/g, ' ').trim() || entry.name,
      repository: `https://github.com/${githubOwner}/${entry.name}`,
      description: entry.description,
    });
  }
  return projects;
}
