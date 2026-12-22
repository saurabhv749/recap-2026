import { animate, scrambleText } from 'animejs';

export function initYearReveal() {
  const year = document.querySelector('#year');
  if (!year) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    year.textContent = '2026';
    return;
  }

  animate(year, {
    innerHTML: scrambleText({
      text: '2026',
      chars: 'numbers',
      perturbation: 0,
      seed: 2026,
      settleDuration: 450,
      settleRate: 10,
      delay: 620,
      ease: 'outExpo'
    }),
  });
}

export function initParticleField() {
  const canvas = document.querySelector('#particle-field');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const context = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let particles = [];
  let frameId = null;
  let isActive = false;

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    const count = Math.min(42, Math.floor(width / 28));
    particles = Array.from({ length: count }, (_, index) => ({
      x: (width * (index + 1)) / (count + 1) + (Math.random() - 0.5) * 90,
      y: Math.random() * height,
      radius: Math.random() * 1.2 + 0.35,
      speed: Math.random() * 0.12 + 0.04,
      drift: Math.random() * 0.18 - 0.09
    }));
  }

  function draw() {
    if (!isActive) {
      frameId = null;
      return;
    }

    context.clearRect(0, 0, width, height);

    particles.forEach((particle, index) => {
      particle.y -= particle.speed;
      particle.x += particle.drift;

      if (particle.y < -4) particle.y = height + 4;
      if (particle.x < -4) particle.x = width + 4;
      if (particle.x > width + 4) particle.x = -4;

      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fillStyle = index % 7 === 0
        ? 'rgba(255, 243, 176, 0.38)'
        : 'rgba(244, 244, 245, 0.18)';
      context.fill();

      particles.slice(index + 1).forEach(other => {
        const dx = particle.x - other.x;
        const dy = particle.y - other.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 110) {
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(other.x, other.y);
          context.strokeStyle = `rgba(113, 113, 122, ${0.07 * (1 - distance / 110)})`;
          context.stroke();
        }
      });
    });

    frameId = requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);

  const hero = document.querySelector('.hero');
  const observer = new IntersectionObserver(entries => {
    const visible = entries[0].isIntersecting;
    isActive = visible;

    if (visible && !frameId) {
      draw();
    } else if (!visible && frameId) {
      cancelAnimationFrame(frameId);
      frameId = null;
      context.clearRect(0, 0, width, height);
    }
  }, { threshold: 0.08 });

  if (hero) observer.observe(hero);
}

export function initHeroViewportAnimation() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    hero.classList.add('is-visible');
    initYearReveal();
    return;
  }

  if (!('IntersectionObserver' in window)) {
    hero.classList.add('is-visible');
    initYearReveal();
    return;
  }

  const observer = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    hero.classList.add('is-visible');
    initYearReveal();
    observer.disconnect();
  }, { threshold: 0.08 });

  observer.observe(hero);
}

export function initSectionReveal() {
  const elements = document.querySelectorAll('.section-reveal');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach(element => element.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  elements.forEach(element => observer.observe(element));
}
