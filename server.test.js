const test = require('node:test');
const assert = require('node:assert');
const { createServer } = require('./server');

test('la página responde 200 y saluda', async () => {
  const server = createServer().listen(0);
  const res = await fetch(`http://localhost:${server.address().port}/`);
  const body = await res.text();
  server.close();

  assert.strictEqual(res.status, 200);
  assert.match(body, /Hola Mundo/);
});
