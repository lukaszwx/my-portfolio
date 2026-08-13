import { prisma } from "@/lib/prisma";
import ProjectsList from "./ProjectsList";

// Server Component: busca os projetos direto do banco (via Prisma). A
// renderização dos cards e a animação de entrada (GSAP) ficam por conta do
// ProjectsList (Client Component), que é quem pode rodar efeitos no navegador.
export default async function ProjectsSection() {
  const projects = await prisma.project.findMany({
    orderBy: { order: "asc" },
  });

  return <ProjectsList projects={projects} />;
}
