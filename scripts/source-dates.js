const { execFileSync } = require('node:child_process');

// Read commit times for tracked sources once. Checkout mtimes are not publication dates.
function sourceDates(root, paths) {
  const dates = new Map();
  try {
    const history = execFileSync('git', [
      '-C', root, 'log', '--no-renames', '--format=%x1e%H%x09%cI',
      '--name-only', 'HEAD', '--', ...paths
    ], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });
    for (const record of history.split('\x1e')) {
      const [header, ...files] = record.trim().split(/\r?\n/);
      const [sha, timestamp] = header.split('\t');
      const parsed = new Date(timestamp);
      if (Number.isNaN(parsed.getTime())) continue;
      // The initial import migrated existing articles to this domain; it did not
      // establish when those individual articles were substantively updated.
      if (sha === '0f6136c89340ce5d0c04ffe57d8ef51f16a4253b') continue;
      for (const file of files.map(s => s.trim()).filter(Boolean)) {
        if (!dates.has(file)) dates.set(file, parsed.toISOString());
      }
    }
  } catch {
    // A source archive may not have Git history. Do not invent an update date.
  }
  return dates;
}

function articleModified(published, committed) {
  return committed && new Date(committed) >= new Date(published) ? committed : published;
}

module.exports = { sourceDates, articleModified };
