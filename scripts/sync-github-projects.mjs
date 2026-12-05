import { randomUUID } from 'node:crypto';
import { mkdir, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import {
  excludedRepositoryNames,
  githubOwner,
  githubProjectsFileVariable,
  repositoryKey,
  repositoryNamePattern,
} from '../src/data/github-projects.ts';
import { moreProjects, projects } from '../src/data/projects.ts';

const apiOrigin = 'https://api.github.com';
const ownerKey = githubOwner.toLowerCase();
const maxListPages = 10;
const maxAliasLookups = 20;
const curatedUrls = [...projects, ...moreProjects].map(({ repository }) => repository);

function isOwnedPublic(repo) {
  return repo?.private === false
    && (!repo.visibility || repo.visibility === 'public')
    && typeof repo.owner?.login === 'string'
    && repo.owner.login.toLowerCase() === ownerKey
    && typeof repo.name === 'string'
    && repositoryNamePattern.test(repo.name);
}

export async function collectGithubProjects(token, fetchFromGitHub = fetch) {
  const deadline = AbortSignal.timeout(25_000);

  async function request(path, allowMissing = false) {
    const response = await fetchFromGitHub(`${apiOrigin}${path}`, {
      headers: {
        accept: 'application/vnd.github+json',
        authorization: `Bearer ${token}`,
        'user-agent': 'dev-divyendh-portfolio-build',
        'x-github-api-version': '2026-03-10',
      },
      signal: AbortSignal.any([deadline, AbortSignal.timeout(7_000)]),
    });
    if (response.url && new URL(response.url).origin !== apiOrigin) {
      throw new Error('GitHub redirected the repository request to an unexpected origin.');
    }
    if (allowMissing && response.status === 404) return null;
    if (!response.ok) {
      throw new Error(`GitHub repository discovery returned HTTP ${response.status}.`);
    }
    return response;
  }

  const repos = [];
  for (let page = 1; page <= maxListPages; page++) {
    const query = new URLSearchParams({ type: 'owner', sort: 'created', direction: 'desc', per_page: '100', page: String(page) });
    const response = await request(`/users/${githubOwner}/repos?${query}`);
    const entries = await response.json();
    if (!Array.isArray(entries)) throw new Error('Expected a list of repositories from GitHub.');
    repos.push(...entries.filter(isOwnedPublic));

    if (!/;\s*rel="next"/i.test(response.headers.get('link') ?? '')) break;
    if (page === maxListPages) {
      throw new Error(`GitHub repository discovery exceeded ${maxListPages} pages.`);
    }
  }

  const excluded = excludedRepositoryNames(curatedUrls);
  const sourceRepository = repositoryKey(`https://github.com/${process.env.GITHUB_REPOSITORY ?? ''}`);
  if (sourceRepository) excluded.add(sourceRepository);
  const listedNames = new Set(repos.map(({ name }) => name.toLowerCase()));
  const aliases = [...new Set(curatedUrls.map(repositoryKey))]
    .filter((name) => name && !listedNames.has(name));
  if (aliases.length > maxAliasLookups) {
    throw new Error(`Too many curated GitHub repository aliases to resolve (limit ${maxAliasLookups}).`);
  }

  // GitHub redirects renamed repository paths to their current records.
  await Promise.all(aliases.map(async (name) => {
    const response = await request(`/repos/${githubOwner}/${name}`, true);
    if (!response) return;
    const repo = await response.json();
    if (isOwnedPublic(repo)) excluded.add(repo.name.toLowerCase());
  }));

  const repositories = [];
  for (const repo of repos) {
    const key = repo.name.toLowerCase();
    if (repo.fork || repo.archived || repo.disabled || excluded.has(key)) continue;
    excluded.add(key);
    repositories.push({
      name: repo.name,
      description: typeof repo.description === 'string' ? repo.description.trim() : '',
    });
  }

  return { owner: githubOwner, repositories };
}

async function sync(token, outputPath) {
  if (!token) throw new Error('GITHUB_TOKEN is required to sync GitHub projects.');
  if (!outputPath) throw new Error(`${githubProjectsFileVariable} must identify the snapshot file.`);

  const snapshot = await collectGithubProjects(token);
  const destination = resolve(outputPath);
  const temporaryFile = `${destination}.${randomUUID()}.tmp`;
  await mkdir(dirname(destination), { recursive: true });
  try {
    await writeFile(temporaryFile, JSON.stringify(snapshot), { flag: 'wx' });
    await rename(temporaryFile, destination);
  } finally {
    await rm(temporaryFile, { force: true });
  }
  console.log(`Synced ${snapshot.repositories.length} public GitHub projects.`);
}

if (import.meta.main) {
  try {
    await sync(process.env.GITHUB_TOKEN, process.env[githubProjectsFileVariable]);
  } catch (error) {
    console.error(`GitHub project sync failed: ${error.message}`);
    process.exitCode = 1;
  }
}
