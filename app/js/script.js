/**
 * Caça Vazamento Almeida - Landing Page
 * JavaScript: Animações, interações e efeitos
 */

// ============================================
// LENIS SMOOTH SCROLL
// ============================================
let lenis;

function initLenis() {
  try {
    lenis = new Lenis({
      lerp: 0.08,
      smooth: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Integração com GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);
  } catch (e) {
    console.warn('Lenis não disponível, usando scroll nativo');
  }
}

// ============================================
// SMOOTH SCROLL PARA LINKS INTERNOS
// ============================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        // Fechar menu mobile se estiver aberto
        closeMobileMenu();

        if (lenis) {
          lenis.scrollTo(target, { offset: -72 }); // offset para o nav fixo
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
}

// ============================================
// NAVIGATION
// ============================================
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
const navMobile = document.getElementById('navMobile');

function initNav() {
  // Scroll effect no nav
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  // Mobile toggle
  navToggle.addEventListener('click', toggleMobileMenu);

  // Fechar menu ao clicar em link
  navMobile.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });
}

function toggleMobileMenu() {
  const isOpen = navMobile.classList.contains('active');

  if (isOpen) {
    closeMobileMenu();
  } else {
    navMobile.classList.add('active');
    navToggle.classList.add('active');
    navToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
}

function closeMobileMenu() {
  navMobile.classList.remove('active');
  navToggle.classList.remove('active');
  navToggle.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

// ============================================
// BACK TO TOP
// ============================================
const backToTop = document.getElementById('backToTop');

function initBackToTop() {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  backToTop.addEventListener('click', () => {
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
}

// ============================================
// ACCORDION (FAQ)
// ============================================
function initAccordion() {
  const accordionItems = document.querySelectorAll('.accordion-item');

  accordionItems.forEach((item) => {
    const trigger = item.querySelector('.accordion-trigger');

    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Fechar todos os itens
      accordionItems.forEach((i) => {
        i.classList.remove('active');
        i.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false');
      });

      // Abrir o clicado (se não estava ativo)
      if (!isActive) {
        item.classList.add('active');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

// ============================================
// GSAP SCROLL REVEALS
// ============================================
function initScrollReveals() {
  // Verificar se GSAP está disponível
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    // Fallback: mostrar todos os elementos
    document
      .querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right')
      .forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // Scroll reveal padrão (fade-up)
  gsap.utils.toArray('.scroll-reveal').forEach((element) => {
    gsap.fromTo(
      element,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  });

  // Stagger para grids de cards
  const cardGrids = document.querySelectorAll('.cards-grid');
  cardGrids.forEach((grid) => {
    const cards = grid.querySelectorAll('.scroll-reveal');
    gsap.fromTo(
      cards,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: grid,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );
  });

  // Scroll reveal da esquerda
  gsap.utils.toArray('.scroll-reveal-left').forEach((element) => {
    gsap.fromTo(
      element,
      { x: -30, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );
  });

  // Scroll reveal da direita
  gsap.utils.toArray('.scroll-reveal-right').forEach((element) => {
    gsap.fromTo(
      element,
      { x: 30, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.7,
        delay: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );
  });

  // Timeline progress
  const timelineSection = document.querySelector('.timeline');
  if (timelineSection) {
    const progress = timelineSection.querySelector('.timeline-progress');
    if (progress) {
      ScrollTrigger.create({
        trigger: timelineSection,
        start: 'top 75%',
        onEnter: () => progress.classList.add('active'),
      });
    }
  }

  // Cidades stagger
  const cidadesGrid = document.querySelector('.cidades-grid');
  if (cidadesGrid) {
    const cidades = cidadesGrid.querySelectorAll('.cidade-tag');
    gsap.fromTo(
      cidades,
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.4,
        stagger: 0.05,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: cidadesGrid,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );
  }
}

// ============================================
// HERO ANIMATIONS
// ============================================
function initHeroAnimations() {
  if (typeof gsap === 'undefined') return;

  const heroTitle = document.querySelector('.hero-title');
  const heroSubtitle = document.querySelector('.hero-subtitle');
  const heroCta = document.querySelector('.hero-cta-group');
  const heroTrust = document.querySelector('.hero-trust');
  const heroLabel = document.querySelector('.hero-content .section-label');

  // Timeline de entrada do hero
  const heroTl = gsap.timeline({ delay: 0.3 });

  // Label
  if (heroLabel) {
    heroTl.fromTo(
      heroLabel,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
    );
  }

  // Title com blur-in
  if (heroTitle) {
    heroTl.fromTo(
      heroTitle,
      { opacity: 0, filter: 'blur(12px)' },
      { opacity: 1, filter: 'blur(0px)', duration: 1, ease: 'power2.out' },
      '-=0.3'
    );
  }

  // Subtitle
  if (heroSubtitle) {
    heroTl.fromTo(
      heroSubtitle,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
      '-=0.5'
    );
  }

  // CTA
  if (heroCta) {
    heroTl.fromTo(
      heroCta,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
      '-=0.3'
    );
  }

  // Trust badges
  if (heroTrust) {
    heroTl.fromTo(
      heroTrust,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
      '-=0.3'
    );
  }
}

// ============================================
// THREE.JS ENERGY FLOW LINES (HERO)
// ============================================
let heroScene, heroCamera, heroRenderer, heroMaterial, heroMesh, heroAnimationId;

function initHeroCanvas() {
  const container = document.getElementById('heroCanvas');
  if (!container) return;

  // Verificar se Three.js está disponível
  if (typeof THREE === 'undefined') {
    console.warn('Three.js não disponível, usando fallback');
    showHeroFallback();
    return;
  }

  try {
    // Scene
    heroScene = new THREE.Scene();
    heroScene.fog = new THREE.FogExp2(0x050a14, 0.05);

    // Camera
    heroCamera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    heroCamera.position.set(0, -2, 4);
    heroCamera.lookAt(0, 1, 0);

    // Renderer
    heroRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    heroRenderer.setSize(window.innerWidth, window.innerHeight);
    heroRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    heroRenderer.setClearColor(0x050a14, 1);
    container.appendChild(heroRenderer.domElement);

    // Shaders
    const vertexShader = `
      uniform float u_time;
      uniform float u_lineSpeed;
      uniform float u_waveSpeed;
      uniform float u_lineCount;
      uniform float u_amplitude;
      uniform float u_frequency;
      uniform float u_thickness;
      uniform float u_spacing;
      uniform float u_opacity;

      varying float vAlpha;

      void main() {
        vec3 pos = position;
        float lineIndex = floor(pos.y / u_spacing);
        float linePhase = lineIndex * 0.7;
        float offset = u_time * u_waveSpeed + linePhase;
        float wave = sin(pos.x * u_frequency + offset) * u_amplitude;
        pos.y += wave;
        float centralInfluence = 1.0 - abs(pos.x) * 0.15;
        centralInfluence = clamp(centralInfluence, 0.0, 1.0);
        float centralWave = sin(u_time * u_waveSpeed * 0.2) * 0.3 * centralInfluence;
        pos.y += centralWave;
        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        float proximityToWave = abs(wave) / u_amplitude;
        vAlpha = (0.6 + proximityToWave * 0.4) * u_opacity;
      }
    `;

    const fragmentShader = `
      uniform vec3 u_lineColor;
      varying float vAlpha;
      void main() {
        gl_FragColor = vec4(u_lineColor, vAlpha);
      }
    `;

    // Material
    heroMaterial = new THREE.ShaderMaterial({
      vertexShader: vertexShader,
      fragmentShader: fragmentShader,
      uniforms: {
        u_time: { value: 0 },
        u_lineSpeed: { value: 0.15 },
        u_waveSpeed: { value: 0.8 },
        u_lineCount: { value: 30.0 },
        u_lineColor: { value: new THREE.Vector3(0.118, 0.565, 1.0) }, // #1E90FF
        u_amplitude: { value: 0.15 },
        u_frequency: { value: 2.5 },
        u_thickness: { value: 0.01 },
        u_spacing: { value: 0.08 },
        u_opacity: { value: 0.7 },
      },
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    // Geometry — criar múltiplas linhas horizontais
    const linesGroup = new THREE.Group();
    const lineCount = 30;
    const spacing = 0.08;

    for (let i = 0; i < lineCount; i++) {
      const geometry = new THREE.PlaneGeometry(12, 0.015, 128, 1);
      const yPos = (i - lineCount / 2) * spacing;
      geometry.translate(0, yPos, 0);
      const line = new THREE.Mesh(geometry, heroMaterial.clone());

      // Variar a opacidade e velocidade de cada linha
      line.material.uniforms.u_opacity.value = 0.3 + Math.random() * 0.5;
      line.material.uniforms.u_waveSpeed.value = 0.6 + Math.random() * 0.6;
      line.material.uniforms.u_amplitude.value = 0.1 + Math.random() * 0.1;
      line.material.uniforms.u_frequency.value = 2.0 + Math.random() * 1.5;

      linesGroup.add(line);
    }

    heroScene.add(linesGroup);
    heroMesh = linesGroup;

    // Animation loop
    const clock = new THREE.Clock();

    function animate() {
      heroAnimationId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Atualizar uniforms de todas as linhas
      linesGroup.children.forEach((line, i) => {
        line.material.uniforms.u_time.value = elapsed;

        // Movimento de baixo para cima
        line.position.y = ((Math.sin(elapsed * 0.15 + i * 0.3) * 0.5) * spacing);
      });

      heroRenderer.render(heroScene, heroCamera);
    }

    animate();

    // Resize handler
    window.addEventListener('resize', onHeroResize);
  } catch (e) {
    console.warn('Erro ao inicializar Three.js:', e);
    showHeroFallback();
  }
}

function onHeroResize() {
  if (!heroCamera || !heroRenderer) return;

  heroCamera.aspect = window.innerWidth / window.innerHeight;
  heroCamera.updateProjectionMatrix();
  heroRenderer.setSize(window.innerWidth, window.innerHeight);
}

function showHeroFallback() {
  const fallback = document.getElementById('heroFallback');
  if (fallback) {
    fallback.classList.add('active');
  }
}

function destroyHeroCanvas() {
  if (heroAnimationId) {
    cancelAnimationFrame(heroAnimationId);
  }
  if (heroRenderer) {
    heroRenderer.dispose();
  }
  if (heroMaterial) {
    if (Array.isArray(heroMaterial)) {
      heroMaterial.forEach((m) => m.dispose());
    } else {
      heroMaterial.dispose();
    }
  }
  window.removeEventListener('resize', onHeroResize);
}

// ============================================
// CTA FINAL ANIMATION
// ============================================
function initCTAAnimation() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  const ctaSection = document.querySelector('.cta-final');
  if (!ctaSection) return;

  const elements = ctaSection.querySelectorAll('.scroll-reveal');

  gsap.fromTo(
    elements[0],
    { scale: 0.95, opacity: 0 },
    {
      scale: 1,
      opacity: 1,
      duration: 0.7,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: ctaSection,
        start: 'top 75%',
        toggleActions: 'play none none none',
      },
    }
  );

  if (elements[1]) {
    gsap.fromTo(
      elements[1],
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        delay: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: ctaSection,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      }
    );
  }
}

// ============================================
// PERFORMANCE: Visibility API
// ============================================
function initVisibilityAPI() {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      // Pausar animações quando a aba não está visível
      if (heroAnimationId) {
        cancelAnimationFrame(heroAnimationId);
      }
    } else {
      // Retomar quando visível
      if (heroRenderer && heroScene && heroCamera) {
        const clock = new THREE.Clock();
        const linesGroup = heroMesh;

        function animate() {
          heroAnimationId = requestAnimationFrame(animate);
          const elapsed = clock.getElapsedTime();

          if (linesGroup && linesGroup.children) {
            linesGroup.children.forEach((line, i) => {
              if (line.material && line.material.uniforms) {
                line.material.uniforms.u_time.value = elapsed;
                line.position.y =
                  (Math.sin(elapsed * 0.15 + i * 0.3) * 0.5) * 0.08;
              }
            });
          }

          heroRenderer.render(heroScene, heroCamera);
        }
        animate();
      }
    }
  });
}

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  // Ordem de inicialização
  initLenis();
  initSmoothScroll();
  initNav();
  initBackToTop();
  initAccordion();
  initHeroAnimations();
  initHeroCanvas();
  initScrollReveals();
  initCTAAnimation();
  initVisibilityAPI();
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
  destroyHeroCanvas();
});
