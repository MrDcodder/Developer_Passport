import { useCallback, useEffect, useState } from 'react';
import {
  FALLBACK_GITHUB_REPOS,
  FALLBACK_GITHUB_USER,
  FALLBACK_REPO_LANGUAGES,
  REPO_PRIORITY_ORDER,
} from '../data/defaultProfile';
import { GitHubRepo, GitHubUser, RepoLanguageMap } from '../types/passport';

const CACHE_KEY = 'passport_github_cache_v2';
const CACHE_TTL_MS = 1000 * 60 * 15; // 15 minutes

interface CachedPayload {
  user: GitHubUser;
  repos: GitHubRepo[];
  languages: RepoLanguageMap;
  fetchedAt: number;
}

export function sortRepos(repos: GitHubRepo[]): GitHubRepo[] {
  return [...repos].sort((a, b) => {
    if (a.fork !== b.fork) return a.fork ? 1 : -1;
    const ai = REPO_PRIORITY_ORDER.indexOf(a.name);
    const bi = REPO_PRIORITY_ORDER.indexOf(b.name);
    if (ai !== -1 && bi !== -1) return ai - bi;
    if (ai !== -1) return -1;
    if (bi !== -1) return 1;
    return new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime();
  });
}

export function useGitHubData(username: string) {
  const [user, setUser] = useState<GitHubUser>(FALLBACK_GITHUB_USER);
  const [repos, setRepos] = useState<GitHubRepo[]>(() => sortRepos(FALLBACK_GITHUB_REPOS));
  const [repoLanguages, setRepoLanguages] = useState<RepoLanguageMap>(FALLBACK_REPO_LANGUAGES);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null);
  const [isLive, setIsLive] = useState<boolean>(false);

  const fetchGitHub = useCallback(
    async (force = false) => {
      const targetUser = username.trim() || 'MrDcodder';
      if (!force) {
        try {
          const raw = localStorage.getItem(`${CACHE_KEY}_${targetUser.toLowerCase()}`);
          if (raw) {
            const parsed = JSON.parse(raw) as CachedPayload;
            if (
              Date.now() - parsed.fetchedAt < CACHE_TTL_MS &&
              parsed.user &&
              parsed.repos?.length
            ) {
              setUser(parsed.user);
              setRepos(sortRepos(parsed.repos));
              if (parsed.languages && Object.keys(parsed.languages).length > 0) {
                setRepoLanguages(parsed.languages);
              }
              setLastSyncedAt(new Date(parsed.fetchedAt));
              setIsLive(true);
              setError(null);
              return;
            }
          }
        } catch {
          // Ignore malformed cache
        }
      }

      setLoading(true);
      setError(null);
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(targetUser)}`, {
            headers: { Accept: 'application/vnd.github+json' },
          }),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(targetUser)}/repos?sort=updated&per_page=100`,
            { headers: { Accept: 'application/vnd.github+json' } }
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error(
            userRes.status === 403
              ? 'GitHub rate limit reached. Showing cached snapshot.'
              : `Could not reach GitHub API (${userRes.status}).`
          );
        }

        const userData = (await userRes.json()) as GitHubUser;
        const reposData = (await reposRes.json()) as GitHubRepo[];
        const sorted = sortRepos(Array.isArray(reposData) ? reposData : FALLBACK_GITHUB_REPOS);

        // Fetch per-repo language byte breakdowns for original repositories
        const originalRepos = sorted.filter((r) => !r.fork).slice(0, 12);
        const langMap: RepoLanguageMap = { ...FALLBACK_REPO_LANGUAGES };
        const langResults = await Promise.allSettled(
          originalRepos.map(async (r) => {
            const res = await fetch(
              `https://api.github.com/repos/${encodeURIComponent(targetUser)}/${encodeURIComponent(r.name)}/languages`,
              { headers: { Accept: 'application/vnd.github+json' } }
            );
            if (!res.ok) return null;
            const data = (await res.json()) as Record<string, number>;
            return { name: r.name, data };
          })
        );
        for (const result of langResults) {
          if (result.status === 'fulfilled' && result.value) {
            langMap[result.value.name] = result.value.data;
          }
        }

        const now = Date.now();
        setUser(userData);
        setRepos(sorted);
        setRepoLanguages(langMap);
        setLastSyncedAt(new Date(now));
        setIsLive(true);

        try {
          const payload: CachedPayload = {
            user: userData,
            repos: sorted,
            languages: langMap,
            fetchedAt: now,
          };
          localStorage.setItem(`${CACHE_KEY}_${targetUser.toLowerCase()}`, JSON.stringify(payload));
        } catch {
          // Storage full or unavailable
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to sync live GitHub data.');
      } finally {
        setLoading(false);
      }
    },
    [username]
  );

  useEffect(() => {
    void fetchGitHub(false);
  }, [fetchGitHub]);

  return {
    user,
    repos,
    repoLanguages,
    loading,
    error,
    lastSyncedAt,
    isLive,
    refresh: () => fetchGitHub(true),
  };
}
