const test = require("node:test");
const assert = require("node:assert/strict");
const { costoEnvio } = require("../api/envios");
const { servidor } = require("../api/servidor");

test("cobra envío por debajo de 40", () => assert.equal(costoEnvio(10), 4.99));
test("el envío es gratis desde 40", () => assert.equal(costoEnvio(40), 0));
test("rechaza un total negativo", () => assert.throws(() => costoEnvio(-1)));

test("/salud responde la versión", async (t) => {
  await new Promise((listo) => servidor.listen(0, listo));
  t.after(() => servidor.close());
  const base = `http://localhost:${servidor.address().port}`;
  const salud = await (await fetch(`${base}/salud`)).json();
  assert.equal(salud.version, require("../package.json").version);
  assert.equal((await fetch(`${base}/envio?total=hola`)).status, 400);
});
