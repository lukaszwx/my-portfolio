"use client";

import { usePathname } from "next/navigation";
import SiteAnimations from "./SiteAnimations";

// O loader (SVG animado) e o SiteAnimations (GSAP) são feitos pro site
// público — /admin não tem nenhum dos elementos que eles animam
// (.header, .hero-*, .sobre, .habilidades, .contato...), então só gerava
// avisos de "target not found" e mostrava o overlay de loading errado
// dentro do painel. usePathname só funciona em Client Component, por isso
// essa checagem foi extraída pra cá (app/layout.tsx continua Server Component).
export default function ConditionalChrome() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) return null;

  return (
    <>
      <div className="loader" id="loader" aria-label="Carregando">
        <svg
          className="loader-node"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 200 200"
          role="img"
          aria-label="Animação de carregamento"
        >
          <line
            className="node-line"
            x1="100"
            y1="100"
            x2="55"
            y2="55"
            stroke="currentColor"
            strokeWidth={6}
            strokeLinecap="round"
          />
          <line
            className="node-line"
            x1="100"
            y1="100"
            x2="145"
            y2="55"
            stroke="currentColor"
            strokeWidth={6}
            strokeLinecap="round"
          />
          <line
            className="node-line"
            x1="100"
            y1="100"
            x2="55"
            y2="145"
            stroke="currentColor"
            strokeWidth={6}
            strokeLinecap="round"
          />
          <line
            className="node-line"
            x1="100"
            y1="100"
            x2="145"
            y2="145"
            stroke="currentColor"
            strokeWidth={6}
            strokeLinecap="round"
          />
          <circle id="node-center" className="node-dot" cx="100" cy="100" r="16" fill="currentColor" />
          <circle className="node-dot node-corner" cx="55" cy="55" r="12" fill="currentColor" />
          <circle className="node-dot node-corner" cx="145" cy="55" r="12" fill="currentColor" />
          <circle className="node-dot node-corner" cx="55" cy="145" r="12" fill="currentColor" />
          <circle className="node-dot node-corner" cx="145" cy="145" r="12" fill="currentColor" />
        </svg>
      </div>

      <SiteAnimations />
    </>
  );
}
