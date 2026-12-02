import { getCollection, type CollectionEntry } from 'astro:content';

export type Issue = CollectionEntry<'digest'>;

export async function getIssues(): Promise<Issue[]> {
  const issues = await getCollection('digest');
  return issues.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

const fmt = (opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', ...opts });

export const shortDate = (d: Date) => fmt({ weekday: 'short', month: 'short', day: 'numeric' }).format(d);
export const longDate = (d: Date) => fmt({ weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }).format(d);
export const monthLabel = (d: Date) => fmt({ month: 'long', year: 'numeric' }).format(d);
export const issueNumber = (n: number) => `#${String(n).padStart(3, '0')}`;
export const issueHref = (issue: Issue) => `/digest/${issue.id}`;
