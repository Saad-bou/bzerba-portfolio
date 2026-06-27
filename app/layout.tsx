import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BZERBA × Saad Bouhamou — Étude de cas Growth & Contenu",
  description:
    "Stratégie data-driven de création de contenu et gestion de communauté pour BZERBA Rabat. Étude de cas par Saad Bouhamou, Growth Marketer & Tech-Driven Content Creator.",
  keywords: "BZERBA, Rabat, growth marketing, contenu, communauté, trottinette, mobilité urbaine",
  authors: [{ name: "Saad Bouhamou" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full antialiased overflow-x-hidden">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
