import "./globals.css";

export const metadata = {
  title: "Painel Luz & Aroma",
  description: "Painel administrativo para gerenciar pedidos e produtos da Luz & Aroma",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
