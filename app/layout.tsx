import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Performaxx Fisioterapia",
  description:
    "Atendimento de fisioterapia personalizado para recuperação, performance e bem-estar.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
