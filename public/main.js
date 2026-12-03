// atualiza o ano do rodapé automaticamente, sem precisar mexer no HTML todo ano
document.getElementById('footer-year').textContent = new Date().getFullYear();

// animação do loader (nó se desenhando do centro pras pontas) roda num escopo isolado,
// separado da timeline principal, pra não disputar com os ScrollTriggers do resto da página
function initLoader() {
  if (typeof gsap === 'undefined') return null;

  const lines = document.querySelectorAll('.node-line');
  const centerDot = document.querySelector('#node-center');
  const cornerDots = document.querySelectorAll('.node-corner');
  if (!lines.length || !centerDot) return null;

  // mede o comprimento real de cada linha e esconde ela via dasharray/dashoffset,
  // assim dá pra animar o "desenho" do traço até o comprimento total
  lines.forEach((line) => {
    const length = line.getTotalLength();
    line.style.strokeDasharray = length;
    line.style.strokeDashoffset = length;
  });

  // resolve assim que os nós terminarem de se conectar pela primeira vez, pra
  // garantir que quem entra no site sempre veja a animação completa antes do
  // loader sumir, mesmo quando a página carrega rápido demais (cache, local etc.)
  let resolveFirstPlay;
  const firstPlay = new Promise((resolve) => { resolveFirstPlay = resolve; });

  const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.4 });

  tl.from(centerDot, {
      scale: 0,
      transformOrigin: '50% 50%',
      duration: 0.3,
      ease: 'back.out(2)',
    })
    .to(lines, {
      strokeDashoffset: 0,
      duration: 0.5,
      stagger: 0.12,
      ease: 'power1.out',
    })
    .from(cornerDots, {
      scale: 0,
      transformOrigin: '50% 50%',
      duration: 0.25,
      stagger: 0.12,
      ease: 'back.out(2)',
    }, '-=0.55')
    .call(() => resolveFirstPlay());

  return { tl, firstPlay };
}

const loader = initLoader();

// todas as outras animações dependem do GSAP, então se ele não carregar (CDN fora do ar, etc.) a página continua funcionando normal, só sem os efeitos
window.addEventListener('load', () => {
  // esconde o loader só depois que a página carregou E os nós já terminaram
  // de se conectar pelo menos uma vez — assim a animação nunca é cortada
  const hideLoader = () => {
    loader?.tl.kill();
    const loaderEl = document.getElementById('loader');
    if (loaderEl) {
      loaderEl.classList.add('hidden');
      loaderEl.addEventListener('transitionend', () => loaderEl.remove(), { once: true });
    }
  };

  if (loader) {
    loader.firstPlay.then(hideLoader);
  } else {
    hideLoader();
  }

  if (typeof gsap === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  // header entra de cima, discretamente
  gsap.from('.header', { opacity: 0, y: -16, duration: 0.7, ease: 'power2.out', delay: 0.5 });

  // timeline do hero: cada elemento entra em sequência pra dar aquele efeito de "revelação"
  const heroTl = gsap.timeline({ delay: 0.6 });
  heroTl
    .from('.hero-top-bar', { opacity: 0, y: 12, duration: 0.5, ease: 'power2.out' })
    .from('.name-line', { opacity: 0, y: 40, duration: 0.7, ease: 'power2.out', stagger: 0.1 }, '-=0.2')
    .from('.hero-aside', { opacity: 0, x: 20, duration: 0.6, ease: 'power2.out' }, '-=0.4')
    .from('.hero-scroll', { opacity: 0, duration: 0.5, ease: 'power2.out' }, '-=0.2')
    .from('.deco-ring', { opacity: 0, scale: 0.9, duration: 1, ease: 'power2.out' }, '-=0.6');

  // cada título de seção some/aparece conforme o usuário rola a página
  document.querySelectorAll('.section').forEach((section) => {
    gsap.from(section.querySelector('.section-header'), {
      scrollTrigger: { trigger: section, start: 'top 80%' },
      opacity: 0,
      y: 20,
      duration: 0.6,
      ease: 'power2.out'
    });
  });

  // texto e números da seção "Sobre" entrando aos poucos
  gsap.from('.sobre-text', {
    scrollTrigger: { trigger: '.sobre', start: 'top 75%' },
    opacity: 0, x: -20, duration: 0.7, ease: 'power2.out', delay: 0.15
  });
  gsap.from('.stat-item', {
    scrollTrigger: { trigger: '.sobre', start: 'top 75%' },
    opacity: 0, y: 16, duration: 0.5, stagger: 0.1, ease: 'power2.out', delay: 0.25
  });

  // cards de tecnologia sobem um a um ao rolar até a seção
  gsap.from('.skill-item', {
    scrollTrigger: { trigger: '.habilidades', start: 'top 80%' },
    opacity: 0, y: 24, duration: 0.5, stagger: 0.08, ease: 'power2.out', delay: 0.15
  });

  // e, junto com o card, a barrinha de nível de cada tecnologia enche até o valor definido em data-level
  document.querySelectorAll('.skill-item').forEach((item) => {
    const fill = item.querySelector('.skill-bar-fill');
    if (!fill) return;
    const level = item.dataset.level || '80';
    ScrollTrigger.create({
      trigger: item,
      start: 'top 85%',
      onEnter: () => gsap.to(fill, { width: level + '%', duration: 1, ease: 'power2.out' })
    });
  });

  // mesma ideia pros cards de projeto
  gsap.from('.project-item', {
    scrollTrigger: { trigger: '.projetos', start: 'top 80%' },
    opacity: 0, y: 24, duration: 0.5, stagger: 0.12, ease: 'power2.out', delay: 0.1
  });

  // e pra seção de contato no final da página
  gsap.from('.contato-headline', {
    scrollTrigger: { trigger: '.contato', start: 'top 80%' },
    opacity: 0, y: 20, duration: 0.7, ease: 'power2.out'
  });
  gsap.from('.contact-item', {
    scrollTrigger: { trigger: '.contato', start: 'top 80%' },
    opacity: 0, y: 12, duration: 0.4, stagger: 0.1, ease: 'power2.out', delay: 0.2
  });
});

// informações de cada projeto usadas no modal de "Detalhes" (chave = valor do data-project no botão)
const projectsData = {
  landing: {
    index: '01',
    title: 'Landing Page de Conversão',
    subtitle: 'UX · Performance · Design',
    description: 'Projeto moderno com foco em conversão. Estrutura visual clara, CTAs estratégicos e animações sutis produzidas com GSAP para melhorar o engajamento.',
    tech: 'HTML5 · CSS3 · JavaScript · GSAP',
    demo: 'https://lukaszwx.github.io/landing-page/',
    code: 'https://github.com/lukaszwx/landing-page'
  },
  dashboard: {
    index: '02',
    title: 'Aplicação JavaScript',
    subtitle: 'Interatividade · Lógica · Animações',
    description: 'Sistema interativo com manipulação avançada do DOM, microinterações e animações suaves. Foco em lógica de programação e experiência do usuário.',
    tech: 'HTML5 · CSS3 · JavaScript · GSAP',
    demo: 'https://lukaszwx.github.io/projeto-dashboard/',
    code: 'https://github.com/lukaszwx/projeto-dashboard'
  },
  // CL Tickets ainda não tem imagem/links definitivos — descomentar quando estiver pronto
  // cltickets: {
  //   index: '05',
  //   title: 'CL Tickets',
  //   subtitle: 'Full Stack · Pagamentos · Ingressos',
  //   description: 'Plataforma de venda de ingressos com checkout via Mercado Pago, geração automática de QR code e notificações por WhatsApp/e-mail.',
  //   tech: 'Next.js · Node.js · Prisma · PostgreSQL',
  //   demo: '',
  //   code: ''
  // },
  // mesma coisa pra Lojja
  // lojja: {
  //   index: '06',
  //   title: 'Lojja',
  //   subtitle: 'Full Stack · E-commerce · Admin',
  //   description: 'E-commerce completo com painel administrativo e banco de dados PostgreSQL.',
  //   tech: 'Next.js · Node.js · Prisma · PostgreSQL',
  //   demo: '',
  //   code: ''
  // },
  institucional: {
    index: '03',
    title: 'Site Institucional',
    subtitle: 'Corporativo · Elegante · Funcional',
    description: 'Site corporativo com animações refinadas, cards de serviços e equipe, depoimentos e formulário de contato funcional. Visual limpo e profissional.',
    tech: 'HTML5 · CSS3 · JavaScript · GSAP',
    demo: 'https://lukaszwx.github.io/projeto-institucional/',
    code: 'https://github.com/lukaszwx/projeto-institucional'
  },
  aurora: {
  index: '04',
  title: 'Aurora Headphones',
  subtitle: 'Produto · Premium · Apple Style',
  description: 'Landing page de produto premium inspirada no design da Apple. Interface minimalista com storytelling visual, animações suaves com GSAP e foco em experiência de produto real.',
  tech: 'HTML5 · CSS3 · JavaScript · GSAP · ScrollTrigger',
  demo: 'https://lukaszwx.github.io/aurora-headphones/',
  code: 'https://github.com/lukaszwx/aurora-headphones.git'
}
};

// controle do modal que abre com os detalhes de cada projeto
const modal       = document.getElementById('projectModal');
const modalIndex  = modal.querySelector('.modal-index');
const modalTitle  = modal.querySelector('.modal-title');
const modalSub    = modal.querySelector('.modal-subtitle');
const modalDesc   = modal.querySelector('.modal-description');
const modalTech   = modal.querySelector('.modal-tech');
const modalDemo   = modal.querySelector('.modal-demo');
const modalCode   = modal.querySelector('.modal-code');
const closeBtn    = modal.querySelector('.modal-close');

function buildTech(str) {
  modalTech.innerHTML = '';
  str.split(' · ').forEach(t => {
    const span = document.createElement('span');
    span.textContent = t.trim();
    modalTech.appendChild(span);
  });
}

function openModal(key) {
  const p = projectsData[key];
  if (!p) return;

  modalIndex.textContent  = p.index;
  modalTitle.textContent  = p.title;
  modalSub.textContent    = p.subtitle;
  modalDesc.textContent   = p.description;
  buildTech(p.tech);
  modalDemo.href = p.demo;
  modalCode.href = p.code;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';

  if (typeof gsap !== 'undefined') {
    gsap.fromTo('.modal',
      { scale: 0.94, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.3, ease: 'power3.out' }
    );
  }

  closeBtn.focus();
}

function closeModal() {
  if (typeof gsap !== 'undefined') {
    gsap.to('.modal', {
      scale: 0.94, opacity: 0, duration: 0.2, ease: 'power3.in',
      onComplete: () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  } else {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

document.querySelectorAll('.btn-details').forEach(btn => {
  btn.addEventListener('click', () => openModal(btn.dataset.project));
});

closeBtn.addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
});

// faz os links internos (tipo #sobre, #contato) rolarem suavemente até a seção, em vez de pular direto
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (!id || id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
