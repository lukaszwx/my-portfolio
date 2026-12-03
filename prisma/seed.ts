import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Dados migrados direto do seu index.html + main.js atuais.
// Depois de rodar o seed uma vez, você nunca mais precisa editar isso na mão,
// tudo passa a ser gerenciado pelo /admin.
const projects = [
  {
    displayIndex: "01",
    title: "Landing Page de Conversão",
    subtitle: "UX · Performance · Design",
    labels: ["UX", "Performance", "Design"],
    description:
      "Projeto moderno com foco em conversão. Estrutura visual clara, CTAs estratégicos e animações sutis produzidas com GSAP para melhorar o engajamento.",
    tech: ["HTML5", "CSS3", "JavaScript", "GSAP"],
    imagePath: "/assets/landing_page.png",
    demoUrl: "https://lukaszwx.github.io/landing-page/",
    codeUrl: "https://github.com/lukaszwx/landing-page",
    order: 1,
    featured: false,
  },
  {
    displayIndex: "02",
    title: "Aplicação JavaScript",
    subtitle: "Interatividade · Lógica · Animações",
    labels: ["Interatividade", "Lógica", "DOM"],
    description:
      "Sistema interativo com manipulação avançada do DOM, microinterações e animações suaves. Foco em lógica de programação e experiência do usuário.",
    tech: ["HTML5", "CSS3", "JavaScript", "GSAP"],
    imagePath: "/assets/javascriptprojeto.png",
    demoUrl: "https://lukaszwx.github.io/projeto-dashboard/",
    codeUrl: "https://github.com/lukaszwx/projeto-dashboard",
    order: 2,
    featured: false,
  },
  {
    displayIndex: "03",
    title: "Site Institucional",
    subtitle: "Corporativo · Elegante · Funcional",
    labels: ["Corporativo", "Animações", "Responsivo"],
    description:
      "Site corporativo com animações refinadas, cards de serviços e equipe, depoimentos e formulário de contato funcional. Visual limpo e profissional.",
    tech: ["HTML5", "CSS3", "JavaScript", "GSAP"],
    imagePath: "/assets/site institucional.png",
    demoUrl: "https://lukaszwx.github.io/projeto-institucional/",
    codeUrl: "https://github.com/lukaszwx/projeto-institucional",
    order: 3,
    featured: false,
  },
  {
    displayIndex: "04",
    title: "Aurora Headphones",
    subtitle: "Produto · Premium · Apple Style",
    labels: ["Produto", "Premium", "UI/UX"],
    description:
      "Landing page de produto premium inspirada no design da Apple. Interface minimalista com storytelling visual, animações suaves com GSAP e foco em experiência de produto real.",
    tech: ["HTML5", "CSS3", "JavaScript", "GSAP", "ScrollTrigger"],
    imagePath: "/assets/aurora.png",
    demoUrl: "https://lukaszwx.github.io/aurora-headphones/",
    codeUrl: "https://github.com/lukaszwx/aurora-headphones.git",
    order: 4,
    featured: false,
  },
  // Estes dois estavam comentados no seu código esperando imagem/link.
  // Preenchi com placeholder, ajuste imagePath/demoUrl/codeUrl direto no /admin.
  {
    displayIndex: "05",
    title: "CL Tickets",
    subtitle: "Full Stack · Pagamentos · Ingressos",
    labels: ["Full Stack", "Pagamentos", "Ingressos"],
    description:
      "Plataforma de venda de ingressos com checkout via Mercado Pago, geração automática de QR code e notificações por WhatsApp/e-mail.",
    tech: ["Next.js", "Node.js", "Prisma", "PostgreSQL"],
    imagePath: null,
    demoUrl: null,
    codeUrl: null,
    order: 5,
    featured: true,
  },
  {
    displayIndex: "06",
    title: "Lojja",
    subtitle: "Full Stack · E-commerce · Admin",
    labels: ["Full Stack", "E-commerce", "Admin"],
    description:
      "E-commerce completo com painel administrativo e banco de dados PostgreSQL.",
    tech: ["Next.js", "Node.js", "Prisma", "PostgreSQL"],
    imagePath: null,
    demoUrl: null,
    codeUrl: null,
    order: 6,
    featured: true,
  },
];

async function main() {
  for (const project of projects) {
    await prisma.project.create({ data: project });
  }
  console.log(`Seed concluído: ${projects.length} projetos criados.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });