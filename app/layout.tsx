import type { Metadata, Viewport } from "next";
import "./globals.css";
import ConditionalChrome from "./components/ConditionalChrome";


export const metadata: Metadata = {
  title: "Lucas Neves — Desenvolvedor Full Stack",
  description:
    "Portfólio de Lucas Neves, desenvolvedor Full Stack focado em interfaces modernas, UX, performance e animações.",
  authors: [{ name: "Lucas Neves" }],
  openGraph: {
    title: "Lucas Neves — Desenvolvedor Full Stack",
    description: "Interfaces modernas com foco em UX, performance e animações.",
    type: "website",
    url: "https://lukaszwx.github.io/my-portfolio/",
  },
  icons: {
    icon: "/assets/logo-lucas.svg",
  },
};


export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-br">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@600&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      </head>
      <body>
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>

        <div className="grain-overlay" aria-hidden="true"></div>

        <ConditionalChrome />

        {children}
      </body>
    </html>
  );
}
