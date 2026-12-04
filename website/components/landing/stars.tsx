'use client';
import { useEffect, useState } from 'react';
import { gitConfig } from '@/lib/shared';

function format(n: number): string {
  return n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : String(n);
}

// Fetched in the browser: the site is a static export, so a build-time count
// would stay frozen until the next deploy. Hidden until there is a star to show.
export function Stars() {
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    fetch(`https://api.github.com/repos/${gitConfig.user}/${gitConfig.repo}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((repo: { stargazers_count?: number } | null) => setStars(repo?.stargazers_count ?? null))
      .catch(() => {});
  }, []);

  if (!stars) return null;
  return (
    <span className="font-mono text-[13px] opacity-70">
      <span aria-hidden="true">★ </span>
      <span className="sr-only">Stars: </span>
      {format(stars)}
    </span>
  );
}
