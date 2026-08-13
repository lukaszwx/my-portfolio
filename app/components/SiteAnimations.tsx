"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Efeitos migrados de public/main.js (GSAP + ScrollTrigger). Fora daqui:
// - o ano do rodapé agora é renderizado no servidor (app/page.tsx);
// - o modal de "Detalhes" do projeto ainda não foi portado (etapa futura);
// - a animação de entrada dos cards de projeto vive em ProjectsList.tsx,
//   porque os dados vêm do banco via Server Component e o efeito só pode
//   rodar depois que esses cards existem no DOM.
export default function SiteAnimations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // --- loader: nó se desenhando do centro pras pontas ---
    const loaderEl = document.getElementById("loader");
    const lines = document.querySelectorAll<SVGLineElement>(".node-line");
    const centerDot = document.querySelector<SVGCircleElement>("#node-center");
    const cornerDots = document.querySelectorAll<SVGCircleElement>(".node-corner");

    let loaderTl: gsap.core.Timeline | null = null;
    let firstPlay: Promise<void> | null = null;

    if (loaderEl && lines.length && centerDot) {
      lines.forEach((line) => {
        const length = line.getTotalLength();
        line.style.strokeDasharray = String(length);
        line.style.strokeDashoffset = String(length);
      });

      let resolveFirstPlay: () => void;
      firstPlay = new Promise((resolve) => {
        resolveFirstPlay = resolve;
      });

      loaderTl = gsap.timeline({ repeat: -1, repeatDelay: 0.4 });
      loaderTl
        .from(centerDot, {
          scale: 0,
          transformOrigin: "50% 50%",
          duration: 0.3,
          ease: "back.out(2)",
        })
        .to(lines, {
          strokeDashoffset: 0,
          duration: 0.5,
          stagger: 0.12,
          ease: "power1.out",
        })
        .from(
          cornerDots,
          {
            scale: 0,
            transformOrigin: "50% 50%",
            duration: 0.25,
            stagger: 0.12,
            ease: "back.out(2)",
          },
          "-=0.55"
        )
        .call(() => resolveFirstPlay());
    }

    // esconde o loader só depois que a página carregou E os nós já
    // terminaram de se conectar pelo menos uma vez
    const hideLoader = () => {
      loaderTl?.kill();
      if (loaderEl) {
        loaderEl.classList.add("hidden");
        loaderEl.addEventListener("transitionend", () => loaderEl.remove(), { once: true });
      }
    };

    if (firstPlay) {
      firstPlay.then(hideLoader);
    } else {
      hideLoader();
    }

    // --- animações de entrada / scroll ---
    const ctx = gsap.context(() => {
      gsap.from(".header", { opacity: 0, y: -16, duration: 0.7, ease: "power2.out", delay: 0.5 });

      const heroTl = gsap.timeline({ delay: 0.6 });
      heroTl
        .from(".hero-top-bar", { opacity: 0, y: 12, duration: 0.5, ease: "power2.out" })
        .from(".name-line", { opacity: 0, y: 40, duration: 0.7, ease: "power2.out", stagger: 0.1 }, "-=0.2")
        .from(".hero-aside", { opacity: 0, x: 20, duration: 0.6, ease: "power2.out" }, "-=0.4")
        .from(".hero-scroll", { opacity: 0, duration: 0.5, ease: "power2.out" }, "-=0.2")
        .from(".deco-ring", { opacity: 0, scale: 0.9, duration: 1, ease: "power2.out" }, "-=0.6");

      // cada título de seção some/aparece conforme o usuário rola a página
      document.querySelectorAll(".section").forEach((section) => {
        const header = section.querySelector(".section-header");
        if (!header) return;
        gsap.from(header, {
          scrollTrigger: { trigger: section, start: "top 80%" },
          opacity: 0,
          y: 20,
          duration: 0.6,
          ease: "power2.out",
        });
      });

      gsap.from(".sobre-text", {
        scrollTrigger: { trigger: ".sobre", start: "top 75%" },
        opacity: 0,
        x: -20,
        duration: 0.7,
        ease: "power2.out",
        delay: 0.15,
      });
      gsap.from(".stat-item", {
        scrollTrigger: { trigger: ".sobre", start: "top 75%" },
        opacity: 0,
        y: 16,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.out",
        delay: 0.25,
      });

      gsap.from(".skill-item", {
        scrollTrigger: { trigger: ".habilidades", start: "top 80%" },
        opacity: 0,
        y: 24,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
        delay: 0.15,
      });

      // barrinha de nível de cada tecnologia enche até o valor de data-level
      document.querySelectorAll<HTMLElement>(".skill-item").forEach((item) => {
        const fill = item.querySelector<HTMLElement>(".skill-bar-fill");
        if (!fill) return;
        const level = item.dataset.level || "80";
        ScrollTrigger.create({
          trigger: item,
          start: "top 85%",
          onEnter: () => gsap.to(fill, { width: level + "%", duration: 1, ease: "power2.out" }),
        });
      });

      gsap.from(".contato-headline", {
        scrollTrigger: { trigger: ".contato", start: "top 80%" },
        opacity: 0,
        y: 20,
        duration: 0.7,
        ease: "power2.out",
      });
      gsap.from(".contact-item", {
        scrollTrigger: { trigger: ".contato", start: "top 80%" },
        opacity: 0,
        y: 12,
        duration: 0.4,
        stagger: 0.1,
        ease: "power2.out",
        delay: 0.2,
      });
    });

    // scroll suave pros links internos (#sobre, #contato, etc.)
    const anchors = document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]');
    const handleAnchorClick = (e: Event) => {
      const a = e.currentTarget as HTMLAnchorElement;
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    anchors.forEach((a) => a.addEventListener("click", handleAnchorClick));

    return () => {
      ctx.revert();
      loaderTl?.kill();
      anchors.forEach((a) => a.removeEventListener("click", handleAnchorClick));
    };
  }, []);

  return null;
}
