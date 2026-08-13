"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type ProjectListItem = {
  id: string;
  displayIndex: string;
  title: string;
  description: string;
  labels: string[];
  tech: string[];
  imagePath: string | null;
  demoUrl: string | null;
};

// Client Component: recebe os projetos já buscados no servidor (ver
// ProjectsSection.tsx) e cuida só da parte que precisa rodar no navegador —
// a animação de entrada dos cards ao rolar até a seção (equivalente ao
// bloco `.project-item` do antigo public/main.js).
export default function ProjectsList({ projects }: { projects: ProjectListItem[] }) {
  const listRef = useRef<HTMLDivElement>(null);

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

  return (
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
              >
                Detalhes
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
