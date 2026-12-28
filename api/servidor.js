const http = require("node:http");
const { version } = require("../package.json");
const { costoEnvio } = require("./envios");

function responder(req, res) {
  const url = new URL(req.url, "http://localhost");
  const json = (codigo, cuerpo) => {
    res.writeHead(codigo, { "content-type": "application/json" });
    res.end(JSON.stringify(cuerpo));
  };
  if (url.pathname === "/salud") return json(200, { servicio: "envios", estado: "ok", version });
  if (url.pathname === "/envio") {
    try {
      const total = Number.parseFloat(url.searchParams.get("total"));
      return json(200, { total, envio: costoEnvio(total) });
    } catch (error) {
      return json(400, { error: error.message });
    }
  }
  return json(404, { error: "no existe" });
}

const servidor = http.createServer(responder);
if (require.main === module) servidor.listen(process.env.PORT || 3000);

module.exports = { servidor };
