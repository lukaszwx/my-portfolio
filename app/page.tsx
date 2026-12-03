import ProjectsSection from "./components/ProjectsSection";

// A lista de projetos vem do banco via Prisma, então a página não pode ser
// pré-renderizada estaticamente em build time (não há DB disponível nesse
// momento) — precisa ser renderizada a cada request.
export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
      <header className="header" id="topo">
        <a href="#topo" className="logo-link" aria-label="Voltar ao topo">
          <span className="logo">
            <svg viewBox="0 0 220 220" role="img" aria-label="Logo Lucas Neves">
              <rect
                x="20"
                y="20"
                width="180"
                height="180"
                rx="18"
                fill="none"
                stroke="currentColor"
                strokeWidth={8}
              />
              <text
                x="72"
                y="132"
                textAnchor="middle"
                fontFamily="'JetBrains Mono','Fira Code',Consolas,monospace"
                fontWeight={600}
                fontSize={70}
                fill="currentColor"
              >
                LN
              </text>
              <rect className="logo-cursor" x="128" y="108" width="34" height="12" fill="currentColor" />
            </svg>
          </span>
          <span className="logo-name">Lukaszwx</span>
        </a>

        <nav aria-label="Navegação principal">
          <a href="#sobre">Sobre</a>
          <a href="#habilidades">Skills</a>
          <a href="#projetos">Projetos</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <main id="conteudo">
        {/* HERO */}
        <section className="hero" aria-label="Apresentação">
          <div className="hero-top-bar">
            <span className="hero-tag">
              <span className="blink-dot"></span> Disponível para projetos
            </span>
            <span className="hero-counter">001 / 005</span>
          </div>

          <div className="hero-content">
            <h1 className="hero-name">
              <span className="name-line">Lucas</span>
              <span className="name-line offset">Neves</span>
            </h1>

            <div className="hero-aside">
              <div className="hero-role">
                <span className="role-line"></span>
                Desenvolvedor Full Stack
              </div>
              <p className="hero-desc">
                Crio interfaces modernas e performáticas com foco em UX, detalhes visuais e
                animações. Estudante de ADS apaixonado por design e código.
              </p>
              <div className="hero-buttons">
                <a href="#projetos" className="btn primary">
                  Ver projetos
                </a>
                <a href="#contato" className="btn ghost">
                  Contato →
                </a>
              </div>
              <div className="hero-stack">
                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
                <span>GSAP</span>
                <span>Git</span>
                <span>Next.js</span>
                <span>Node.js</span>
                <span>Prisma</span>
                <span>PostgreSQL</span>
                <span>React Native</span>
              </div>
            </div>
{/* 
            <div className="hero-visual" aria-hidden="true">
              <div className="hero-visual-inner">
                <div className="hero-visual-bg"></div>
                <img src="/assets/Lucas.jpeg" alt="" className="hero-visual-img" />
              </div>
            </div>
          </div> */}

          <div className="hero-footer">
            <div className="hero-socials">
              <a
                href="https://github.com/lukaszwx"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <i className="fa-brands fa-github" aria-hidden="true"></i>
                <span className="sr-only">GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/lucasneves"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <i className="fa-brands fa-linkedin" aria-hidden="true"></i>
                <span className="sr-only">LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="hero-scroll" aria-hidden="true">
            <div className="scroll-track">
              <div className="scroll-thumb"></div>
            </div>
            <span>scroll</span>
          </div>

          <div className="hero-deco" aria-hidden="true">
            <svg className="deco-ring" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="200" cy="200" r="160" stroke="white" strokeWidth={0.5} strokeDasharray="4 8" />
              <circle cx="200" cy="200" r="100" stroke="white" strokeWidth={0.3} opacity={0.4} />
            </svg>
            <div className="deco-corner-tl"></div>
            <div className="deco-corner-br"></div>
          </div>
        </section>

        {/* SOBRE */}
        <section className="section sobre" id="sobre">
          <div className="section-header">
            <span className="section-num">002</span>
            <h2>Sobre</h2>
            <div className="section-rule"></div>
          </div>
          <div className="sobre-grid">
            <div className="sobre-text">
              <p>
                Sou desenvolvedor Full Stack e estudante de <em>Análise e Desenvolvimento de Sistemas</em>,
                com experiência no desenvolvimento de sistemas completos em produção, do front-end ao banco
                de dados.
              </p>
              <p>
                Já implementei integração de pagamentos com Mercado Pago e desenvolvi aplicativos mobile,
                unindo atenção a detalhes, hierarquia visual e microinterações com back-end robusto e
                escalável. Trabalho com iniciativa e aprendizado contínuo.
              </p>
            </div>
            <div className="sobre-stats">
              <div className="stat-item">
                <span className="stat-val">11</span>
                <span className="stat-desc">Projetos concluídos</span>
              </div>
              <div className="stat-item">
                <span className="stat-val">ADS</span>
                <span className="stat-desc">Análise e Desenv. de Sistemas</span>
              </div>
              <div className="stat-item">
                <span className="stat-val">∞</span>
                <span className="stat-desc">Dedicação ao aprendizado</span>
              </div>
            </div>
          </div>
        </section>

        {/* HABILIDADES */}
        <section className="section habilidades" id="habilidades">
          <div className="section-header">
            <span className="section-num">003</span>
            <h2>Tecnologias</h2>
            <div className="section-rule"></div>
          </div>
          <div className="skills-grid" role="list">
            <div className="skill-item" role="listitem" data-level="95">
              <div className="skill-ico">
                <i className="fa-brands fa-html5" aria-hidden="true"></i>
              </div>
              <div className="skill-info">
                <strong>HTML5</strong>
                <span>Semântica · Acessibilidade</span>
                <div className="skill-bar">
                  <div className="skill-bar-fill"></div>
                </div>
              </div>
              <div className="skill-line"></div>
            </div>
            <div className="skill-item" role="listitem" data-level="90">
              <div className="skill-ico">
                <i className="fa-brands fa-css3-alt" aria-hidden="true"></i>
              </div>
              <div className="skill-info">
                <strong>CSS3</strong>
                <span>Flexbox · Grid · Animações</span>
                <div className="skill-bar">
                  <div className="skill-bar-fill"></div>
                </div>
              </div>
              <div className="skill-line"></div>
            </div>
            <div className="skill-item" role="listitem" data-level="90">
              <div className="skill-ico">
                <i className="fa-brands fa-js" aria-hidden="true"></i>
              </div>
              <div className="skill-info">
                <strong>JavaScript</strong>
                <span>DOM · Async · Fetch API</span>
                <div className="skill-bar">
                  <div className="skill-bar-fill"></div>
                </div>
              </div>
              <div className="skill-line"></div>
            </div>
            <div className="skill-item" role="listitem" data-level="85">
              <div className="skill-ico">
                <i className="fa-solid fa-bolt" aria-hidden="true"></i>
              </div>
              <div className="skill-info">
                <strong>GSAP</strong>
                <span>ScrollTrigger · Timelines</span>
                <div className="skill-bar">
                  <div className="skill-bar-fill"></div>
                </div>
              </div>
              <div className="skill-line"></div>
            </div>
            <div className="skill-item" role="listitem" data-level="85">
              <div className="skill-ico">
                <i className="fa-brands fa-github" aria-hidden="true"></i>
              </div>
              <div className="skill-info">
                <strong>Git &amp; GitHub</strong>
                <span>Versionamento · Colaboração</span>
                <div className="skill-bar">
                  <div className="skill-bar-fill"></div>
                </div>
              </div>
              <div className="skill-line"></div>
            </div>
            <div className="skill-item" role="listitem" data-level="85">
              <div className="skill-ico">
                <i className="fa-solid fa-n" aria-hidden="true"></i>
              </div>
              <div className="skill-info">
                <strong>Next.js</strong>
                <span>SSR · Rotas · Performance</span>
                <div className="skill-bar">
                  <div className="skill-bar-fill"></div>
                </div>
              </div>
              <div className="skill-line"></div>
            </div>
            <div className="skill-item" role="listitem" data-level="80">
              <div className="skill-ico">
                <i className="fa-brands fa-node-js" aria-hidden="true"></i>
              </div>
              <div className="skill-info">
                <strong>Node.js</strong>
                <span>APIs · Servidor · Integrações</span>
                <div className="skill-bar">
                  <div className="skill-bar-fill"></div>
                </div>
              </div>
              <div className="skill-line"></div>
            </div>
            <div className="skill-item" role="listitem" data-level="75">
              <div className="skill-ico">
                <i className="fa-solid fa-database" aria-hidden="true"></i>
              </div>
              <div className="skill-info">
                <strong>Prisma</strong>
                <span>ORM · Migrations</span>
                <div className="skill-bar">
                  <div className="skill-bar-fill"></div>
                </div>
              </div>
              <div className="skill-line"></div>
            </div>
            <div className="skill-item" role="listitem" data-level="75">
              <div className="skill-ico">
                <i className="fa-solid fa-database" aria-hidden="true"></i>
              </div>
              <div className="skill-info">
                <strong>PostgreSQL</strong>
                <span>Banco de dados relacional</span>
                <div className="skill-bar">
                  <div className="skill-bar-fill"></div>
                </div>
              </div>
              <div className="skill-line"></div>
            </div>
            <div className="skill-item" role="listitem" data-level="70">
              <div className="skill-ico">
                <i className="fa-solid fa-mobile-screen" aria-hidden="true"></i>
              </div>
              <div className="skill-info">
                <strong>React Native</strong>
                <span>Aplicativos mobile</span>
                <div className="skill-bar">
                  <div className="skill-bar-fill"></div>
                </div>
              </div>
              <div className="skill-line"></div>
            </div>
          </div>
        </section>

        {/* PROJETOS */}
        <section className="section projetos" id="projetos">
          <div className="section-header">
            <span className="section-num">004</span>
            <h2>Projetos</h2>
            <div className="section-rule"></div>
          </div>

          <ProjectsSection />
        </section>

        {/* CONTATO */}
        <section className="section contato" id="contato">
          <div className="section-header">
            <span className="section-num">005</span>
            <h2>Contato</h2>
            <div className="section-rule"></div>
          </div>
          <div className="contato-inner">
            <p className="contato-headline">
              Tem um projeto em mente?
              <br />
              <strong>Vamos conversar.</strong>
            </p>
            <div className="contact-links">
              <a
                href="https://github.com/lukaszwx"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
                aria-label="GitHub"
              >
                <i className="fa-brands fa-github"></i>
                <span>lukaszwx</span>
                <span className="contact-arrow">→</span>
              </a>
              <a href="mailto:lukas.enginer7@gmail.com" className="contact-item" aria-label="Email">
                <i className="fa-solid fa-envelope"></i>
                <span>lukas.enginer7@gmail.com</span>
                <span className="contact-arrow">→</span>
              </a>
              <a
                href="https://wa.me/5586994913282"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
                aria-label="WhatsApp"
              >
                <i className="fa-brands fa-whatsapp"></i>
                <span>WhatsApp</span>
                <span className="contact-arrow">→</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-inner">
          <a href="#footer" className="logo-link" aria-label="Voltar ao topo">
            <img src="/assets/Lucas.jpeg" alt="minha logo" className="logo-img" />
            <span className="logo-name">LN</span>
          </a>
          <span>
            Lucas Neves · <span id="footer-year">{new Date().getFullYear()}</span>
          </span>
          <span className="footer-right">Desenvolvedor Full Stack</span>
        </div>
      </footer>
    </>
  );
}
