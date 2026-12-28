const test = require('node:test');
const assert = require('node:assert');
const { once } = require('node:events');
const app = require('../src/index');

test('GET / returns 200', async (t) => {
  const server = app.listen(0); // any free port
  t.after(() => server.close());
  await once(server, 'listening');

  const res = await fetch(`http://localhost:${server.address().port}/`);
  assert.strictEqual(res.status, 200);
});