import { erro, proxy } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function PUT(req, { params }) {
  const { id } = await params;
  const corpo = await req.json().catch(() => null);
  if (!corpo?.nome || corpo?.preco === undefined || corpo?.preco === null) {
    return erro("Informe ao menos o nome e o preço do produto.");
  }
  // A API substitui o registro inteiro, por isso enviamos todos os campos.
  return proxy(`/produto/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: {
      nome: corpo.nome,
      preco: String(corpo.preco),
      quantidade: Number(corpo.quantidade ?? 0),
      fragrancia: corpo.fragrancia ?? "",
      imagem: corpo.imagem ?? "",
    },
  });
}

export async function DELETE(_req, { params }) {
  const { id } = await params;
  return proxy(`/produto/${encodeURIComponent(id)}`, { method: "DELETE" });
}
