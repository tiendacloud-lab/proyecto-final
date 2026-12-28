// Costo de envío: gratis desde 40 dólares.
const COSTO = 4.99;
const GRATIS_DESDE = 40;

function costoEnvio(total) {
  if (!Number.isFinite(total) || total < 0) throw new Error("total inválido");
  return total >= GRATIS_DESDE ? 0 : COSTO;
}

module.exports = { costoEnvio };
