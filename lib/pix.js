/**
 * Geração do BR Code (Pix) no padrão EMV® QRCPS.
 * Basta ajustar CHAVE_PIX, RECEBEDOR e CIDADE para os dados da loja.
 */

/** Chave Pix (telefone no formato internacional). */
export const CHAVE_PIX = "+5548984746137";

/** Nome do recebedor exibido no app do banco (máx. 25 caracteres). */
export const RECEBEDOR = "Maria Vitória Andretti Machado";

/** Cidade do recebedor (máx. 15 caracteres). */
export const CIDADE = "Palhoça - SC";

/** Remove acentos, pois o padrão EMV aceita apenas ASCII. */
function semAcentos(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

/** Mantém apenas letras, números e espaços, respeitando o limite do campo. */
function limpar(texto, limite) {
  return semAcentos(texto)
    .replace(/[^A-Za-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, limite);
}

/** Monta um campo EMV no formato "ID + tamanho(2) + valor". */
function campo(id, valor) {
  return `${id}${String(valor.length).padStart(2, "0")}${valor}`;
}

/** CRC16/CCITT-FALSE, exigido pelo campo 63 do BR Code. */
export function crc16(payload) {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let bit = 0; bit < 8; bit++) {
      crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

/**
 * Gera o código "copia e cola" do Pix para um valor e identificador opcionais.
 * O identificador (txid) aceita apenas letras e números, com até 25 caracteres.
 */
export function gerarPixCopiaECola(opcoes = {}) {
  const txid = (opcoes.txid || "").replace(/[^A-Za-z0-9]/g, "").slice(0, 25) || "***";

  const contaComerciante = campo("00", "br.gov.bcb.pix") + campo("01", CHAVE_PIX);

  let payload = "";
  payload += campo("00", "01");
  payload += campo("26", contaComerciante);
  payload += campo("52", "0000");
  payload += campo("53", "986");
  if (opcoes.valor && opcoes.valor > 0) {
    payload += campo("54", opcoes.valor.toFixed(2));
  }
  payload += campo("58", "BR");
  payload += campo("59", limpar(RECEBEDOR, 25));
  payload += campo("60", limpar(CIDADE, 15));
  payload += campo("62", campo("05", txid));
  payload += "6304";
  payload += crc16(payload);

  return payload;
}
