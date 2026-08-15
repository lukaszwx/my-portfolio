"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type ProjectListItem = {
  id: string;
  displayIndex: string;
  title: string;
  subtitle: string;
  description: string;
  labels: string[];
  tech: string[];
  imagePath: string | null;
  demoUrl: string | null;
  codeUrl: string | null;
};

// Client Component: recebe os projetos já buscados no servidor (ver
// ProjectsSection.tsx) e cuida da parte que precisa rodar no navegador —
// a animação de entrada dos cards ao rolar até a seção e o modal de
// "Detalhes" de cada projeto (ambos equivalentes ao antigo public/main.js).
export default function ProjectsList({ projects }: { projects: ProjectListItem[] }) {
  const listRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const activeProject = projects.find((p) => p.id === activeProjectId) ?? null;

  // reveal dos cards ao rolar até a seção
  useEffect(() => {
    if (!listRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const items = listRef.current.querySelectorAll(".project-item");
    if (!items.length) return;

    const tween = gsap.from(items, {
      scrollTrigger: { trigger: listRef.current, start: "top 80%" },
      opacity: 0,
      y: 24,
      duration: 0.5,
      stagger: 0.12,
      ease: "power2.out",
      delay: 0.1,
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [projects]);

  // animação de saída (encolhe/esmaece o card do modal) antes de desmontar o
  // conteúdo — só depois disso a overlay perde a classe "active" e some
  // via transição de opacidade do CSS, igual ao main.js original
  const closeModal = useCallback(() => {
    if (modalRef.current) {
      gsap.to(modalRef.current, {
        scale: 0.94,
        opacity: 0,
        duration: 0.2,
        ease: "power3.in",
        onComplete: () => setActiveProjectId(null),
      });
    } else {
      setActiveProjectId(null);
    }
  }, []);

  // animação de entrada + trava de scroll + foco + Esc, disparados sempre
  // que um projeto é selecionado
  useEffect(() => {
    if (!activeProjectId) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    if (modalRef.current) {
      gsap.fromTo(
        modalRef.current,
        { scale: 0.94, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.3, ease: "power3.out" }
      );
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeProjectId, closeModal]);

  return (
    <>
      <div className="projects-list" ref={listRef}>
        {projects.map((project) => (
          <article className="project-item" key={project.id}>
            <div className="project-index">{project.displayIndex}</div>
            <div className="project-thumb">
              {project.imagePath && (
                <img src={project.imagePath} alt={project.title} loading="lazy" />
              )}
            </div>
            <div className="project-body">
              <div className="project-labels">
                {project.labels.map((label) => (
                  <span key={label}>{label}</span>
                ))}
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-stack">{project.tech.join(" · ")}</div>
              <div className="project-actions">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn primary small"
                  >
                    Ver projeto ↗
                  </a>
                )}
                <button
                  type="button"
                  className="btn ghost small btn-details"
                  data-project={project.id}
                  onClick={() => setActiveProjectId(project.id)}
                >
                  Detalhes
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div
        className={`modal-overlay${activeProjectId ? " active" : ""}`}
        id="projectModal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modalTitle"
        aria-describedby="modalDesc"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeModal();
        }}
      >
        <div className="modal" tabIndex={-1} ref={modalRef}>
          <button
            className="modal-close"
            aria-label="Fechar modal"
            type="button"
            ref={closeButtonRef}
            onClick={closeModal}
          >
            ✕
          </button>
          <div className="modal-index" id="modalIndex">
            {activeProject?.displayIndex}
          </div>
          <h3 className="modal-title" id="modalTitle">
            {activeProject?.title}
          </h3>
          <span className="modal-subtitle">{activeProject?.subtitle}</span>
          <p className="modal-description" id="modalDesc">
            {activeProject?.description}
          </p>
          <p className="modal-label">Tecnologias</p>
          <div className="modal-tech" aria-label="Tecnologias usadas">
            {activeProject?.tech.map((t) => <span key={t}>{t}</span>)}
          </div>
          <div className="modal-buttons">
            {activeProject?.demoUrl && (
              <a
                href={activeProject.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn primary modal-demo"
              >
                Ver Demo ↗
              </a>
            )}
            {activeProject?.codeUrl && (
              <a
                href={activeProject.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn ghost modal-code"
              >
                Ver Código
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
