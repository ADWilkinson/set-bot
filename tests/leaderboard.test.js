const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { leaderboardFromDirectory } = require('../leaderboard');

test('formats recorded reports as a descending leaderboard with the top three medals', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'set-reports-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  assert.match(leaderboardFromDirectory(dir), /^\*\*Set Performance Leaderboard\*\*/);
  for (const [name, change] of [['A', '-1.5'], ['B', '8'], ['C', '10.25'], ['D', '0']]) {
    fs.writeFileSync(path.join(dir, name + '.json'), JSON.stringify({ name, price: '2.00', priceChange: change }));
  }
  const message = leaderboardFromDirectory(dir);
  assert.deepEqual([...message.matchAll(/^(?:(🥇|🥈|🥉) )?\*\*([A-D])\*\*$/gmu)].map(m => [m[1], m[2]]),
    [['🥇', 'C'], ['🥈', 'B'], ['🥉', 'D'], [undefined, 'A']]);
  assert.match(message, /Price: 2\.00 \| Change \(%\): -1\.5/);
});
