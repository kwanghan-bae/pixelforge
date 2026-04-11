const cache = new Map<string, boolean>();

export async function isAllowedByRobots(url: string, userAgent: string): Promise<boolean> {
  try {
    const parsed = new URL(url);
    const robotsUrl = `${parsed.origin}/robots.txt`;
    if (cache.has(robotsUrl)) return cache.get(robotsUrl)!;

    const res = await fetch(robotsUrl, { signal: AbortSignal.timeout(5000) });
    if (!res.ok) { cache.set(robotsUrl, true); return true; }
    const text = await res.text();

    // Simple check: look for Disallow on our path
    const lines = text.split('\n');
    let applies = false;
    for (const line of lines) {
      const trimmed = line.trim().toLowerCase();
      if (trimmed.startsWith('user-agent:')) {
        const agent = trimmed.slice(11).trim();
        applies = agent === '*' || userAgent.toLowerCase().includes(agent);
      }
      if (applies && trimmed.startsWith('disallow:')) {
        const disallowedPath = trimmed.slice(9).trim();
        if (disallowedPath && parsed.pathname.startsWith(disallowedPath)) {
          cache.set(robotsUrl, false);
          return false;
        }
      }
    }
    cache.set(robotsUrl, true);
    return true;
  } catch {
    return true; // allow on error
  }
}
