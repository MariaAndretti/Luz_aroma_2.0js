export const IMAGEM_BASE = "https://luz-e-aroma-self.vercel.app/imagens/";

export function formatarMoeda(valor) {
  return Number(valor || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

/** Converte ISO (UTC) para "YYYY-MM-DD" sem sofrer deslocamento de fuso. */
export function dataISO(valor) {
  return (valor || "").slice(0, 10);
}

export function formatarData(valor) {
  const iso = dataISO(valor);
  const [ano, mes, dia] = iso.split("-");
  return ano && mes && dia ? `${dia}/${mes}/${ano}` : "—";
}

export function hojeISO() {
  return new Date().toISOString().slice(0, 10);
}

export function situacaoDa(data) {
  const iso = dataISO(data);
  const hoje = hojeISO();
  if (iso < hoje) return "atrasado";
  if (iso === hoje) return "hoje";
  return "agendado";
}

export const ROTULO_SITUACAO = {
  atrasado: "Atrasado",
  hoje: "Hoje",
  agendado: "Agendado",
};

/** Junta reservas e produtos em pedidos prontos para exibição. */
export function montarPedidos(reservas, produtos) {
  const porId = new Map(produtos.map((p) => [Number(p.id_produto), p]));
  return reservas.map((r) => {
    const produto = porId.get(Number(r.id_produto));
    return {
      ...r,
      produtoNome: produto?.nome ?? `Produto #${r.id_produto}`,
      produtoImagem: produto?.imagem ?? "",
      data: dataISO(r.data_reserva),
      total: Number(r.valor_total || 0),
      situacao: situacaoDa(r.data_reserva),
    };
  });
}
