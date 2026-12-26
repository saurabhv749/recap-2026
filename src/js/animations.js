import { animate } from 'animejs/animation';
import { scrambleText } from 'animejs/text';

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
  }, { threshold: 0.1 });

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
  }, { threshold: 0.15 });

  elements.forEach(element => observer.observe(element));
}

export function initRepoInteractions() {
  const section = document.querySelector('#breakout-repo');
  const counter = section && section.querySelector('#repo-stars');
  const card = section && section.querySelector('.repo__card');
  if (!section || !counter || !card) return;

  const target = Number(counter.dataset.count);
  if (!Number.isFinite(target)) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finishCounter = () => {
    counter.textContent = String(target);
  };

  if (reducedMotion || !('IntersectionObserver' in window)) {
    finishCounter();
  } else {
    let frameId;
    const duration = 3000;
    const startCounter = () => {
      const startTime = performance.now();
      const tick = now => {
        const progress = Math.min((now - startTime) / duration, 1);
        const easedProgress = 1 - (1 - progress) ** 3;
        counter.textContent = String(Math.round(target * easedProgress));
        if (progress < 1) {
          frameId = requestAnimationFrame(tick);
        }
      };

      frameId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      startCounter();
      observer.disconnect();
    }, { threshold: 0.25 });
    observer.observe(section);
  }

  if (reducedMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  card.addEventListener('pointermove', event => {
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    const rotateY = (x - 0.5) * 5;
    const rotateX = (0.5 - y) * 5;
    card.style.setProperty('--repo-rotate-x', `${rotateX}deg`);
    card.style.setProperty('--repo-rotate-y', `${rotateY}deg`);
  });

  card.addEventListener('pointerleave', () => {
    card.style.setProperty('--repo-rotate-x', '0deg');
    card.style.setProperty('--repo-rotate-y', '0deg');
  });
}

export function initAgentTerminal() {
  const section = document.querySelector('#browser-agents');
  const terminal = section && section.querySelector('.agent-terminal');
  const lines = terminal && Array.from(terminal.querySelectorAll('.agent-terminal__line'));
  if (!section || !terminal || !lines || !lines.length) return;

  const outputs = lines.map(line => line.querySelector('.agent-terminal__output'));
  if (outputs.some(output => !output)) return;

  const showStaticTranscript = () => {
    outputs.forEach(output => {
      output.textContent = output.dataset.text || '';
    });
    terminal.classList.add('is-complete', 'is-paused');
  };

  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !('IntersectionObserver' in window)
  ) {
    showStaticTranscript();
    return;
  }

  let lineIndex = 0;
  let characterIndex = 0;
  let isActive = false;
  let isComplete = false;
  let timer;

  const typeNextCharacter = () => {
    if (!isActive || isComplete) return;

    const line = lines[lineIndex];
    const output = outputs[lineIndex];
    const text = output.dataset.text || '';

    if (characterIndex < text.length) {
      output.textContent += text.charAt(characterIndex);
      characterIndex += 1;
      timer = window.setTimeout(typeNextCharacter, characterIndex === text.length ? 300 : 28);
      return;
    }

    line.classList.remove('is-active');
    lineIndex += 1;
    characterIndex = 0;
    if (lineIndex === lines.length) {
      isComplete = true;
      terminal.classList.add('is-complete');
      return;
    }

    lines[lineIndex].classList.add('is-active');
    timer = window.setTimeout(typeNextCharacter, 230);
  };

  const start = () => {
    if (isActive || isComplete) return;
    isActive = true;
    terminal.classList.remove('is-paused');
    lines[lineIndex].classList.add('is-active');
    timer = window.setTimeout(typeNextCharacter, 180);
  };

  const pause = () => {
    isActive = false;
    window.clearTimeout(timer);
    terminal.classList.add('is-paused');
  };

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      start();
    } else {
      pause();
    }
  }, { threshold: 0.1 });

  observer.observe(section);
}

export function initHarnessFlow() {
  const section = document.querySelector('#agent-harness');
  const svg = section && section.querySelector('.harness__paths');
  if (!section || !svg) return;

  const motions = Array.from(svg.querySelectorAll('animateMotion'));
  const canControlMotion = typeof svg.pauseAnimations === 'function' &&
    typeof svg.unpauseAnimations === 'function' &&
    motions.length > 0 &&
    motions.every(motion => typeof motion.beginElement === 'function');

  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !('IntersectionObserver' in window) ||
    !canControlMotion
  ) {
    section.classList.add('is-static');
    return;
  }

  svg.pauseAnimations();
  let hasStarted = false;
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      if (!hasStarted) {
        motions.forEach(motion => motion.beginElement());
        hasStarted = true;
      }
      svg.unpauseAnimations();
      section.classList.add('is-active');
      section.classList.remove('is-paused');
    } else {
      svg.pauseAnimations();
      section.classList.remove('is-active');
      section.classList.add('is-paused');
    }
  }, { threshold: 0.1 });

  observer.observe(section);
}

export function initWordsInMotion() {
  const section = document.querySelector('#voice-note');
  if (!section) return;

  const cells = Array.from(section.querySelectorAll('.voice-note__cell span'));
  const notes = Array.from(section.querySelectorAll('.voice-note__note'));
  const topics = [
    'Subject–Verb Agreement',
    'Articles',
    'Plurals',
    'Countable vs. Uncountable',
    'Prepositions',
    'Phrasal Verbs',
    'Tenses',
    'Stative Verbs',
    'Modals',
    'Gerund / Infinitive',
    'Reported Speech',
    'Causatives',
    'Active–Passive Voice',
    'Conditionals',
    'Quantifiers',
    'Subjunctive Mood',
    'Natural Collocations',
    'Preference',
    'Non-rhoticity',
    'Catenation',
    'Intrusion',
    'Elision',
    'Assimilation',
    'IPA'
  ];
  if (!cells.length || !notes.length) return;

  let topicIndex = 0;
  let previousCell = -1;
  let wordTimer;
  let swapTimer;
  let noteTimer;
  let initialized = false;
  let isActive = false;

  const showTopic = (cell, text, delay = 0, animate = true) => {
    cell.textContent = text;
    if (!animate) return;

    cell.style.animationDelay = `${delay}ms`;
    cell.classList.remove('is-leaving');
    cell.classList.add('is-entering');
    cell.onanimationend = () => {
      cell.classList.remove('is-entering');
      cell.style.animationDelay = '';
      cell.onanimationend = null;
    };
  };

  const seedGrid = (animate = true) => {
    const positions = cells.map((_, index) => index);
    for (let index = positions.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [positions[index], positions[randomIndex]] = [positions[randomIndex], positions[index]];
    }

    positions.forEach((position, index) => {
      showTopic(cells[position], topics[topicIndex], index * 120, animate);
      topicIndex = (topicIndex + 1) % topics.length;
    });
    initialized = true;
  };

  const chooseCell = () => {
    if (cells.length < 2) return 0;
    let position;
    do {
      position = Math.floor(Math.random() * cells.length);
    } while (position === previousCell);
    previousCell = position;
    return position;
  };

  const scheduleWord = () => {
    if (!isActive) return;
    wordTimer = window.setTimeout(() => {
      const cell = cells[chooseCell()];
      cell.classList.add('is-leaving');
      swapTimer = window.setTimeout(() => {
        if (!isActive) return;
        showTopic(cell, topics[topicIndex]);
        topicIndex = (topicIndex + 1) % topics.length;
        scheduleWord();
      }, 280);
    }, 1500);
  };

  const scheduleNote = index => {
    if (!isActive) return;
    noteTimer = window.setTimeout(() => {
      notes[index].classList.remove('is-active');
      const nextIndex = (index + 1) % notes.length;
      notes[nextIndex].classList.add('is-active');
      scheduleNote(nextIndex);
    }, 4200);
  };

  const start = () => {
    if (isActive) return;
    isActive = true;
    section.classList.remove('is-paused');

    if (!initialized) {
      seedGrid();
      notes[0].classList.add('is-active');
    }

    scheduleWord();
    scheduleNote(notes.findIndex(note => note.classList.contains('is-active')));
  };

  const stop = () => {
    isActive = false;
    window.clearTimeout(wordTimer);
    window.clearTimeout(swapTimer);
    window.clearTimeout(noteTimer);
    wordTimer = undefined;
    swapTimer = undefined;
    noteTimer = undefined;
    section.classList.add('is-paused');
    cells.forEach(cell => {
      cell.classList.remove('is-entering', 'is-leaving');
      cell.style.animationDelay = '';
      cell.onanimationend = null;
    });
  };

  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !('IntersectionObserver' in window)
  ) {
    seedGrid(false);
    notes[0].classList.add('is-active');
    section.classList.add('is-paused');
    return;
  }

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      start();
    } else {
      stop();
    }
  }, { threshold: 0.2 });

  observer.observe(section);
}

export function initDecemberBreath() {
  const section = document.querySelector('#december');
  if (
    !section ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !('IntersectionObserver' in window)
  ) return;

  const observer = new IntersectionObserver(entries => {
    section.classList.toggle('is-active', entries[0].isIntersecting);
  }, { threshold: 0.18 });

  observer.observe(section);
}

export function initYoutubeRecap() {
  const section = document.querySelector('#youtube-recap');
  if (!section) return;

  const gallery = section.querySelector('.youtube-recap__gallery');
  const cards = Array.from(section.querySelectorAll('.youtube-recap__card'));
  if (!gallery || !cards.length) return;

  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !('IntersectionObserver' in window)
  ) return;

  cards.forEach(card => card.classList.add('is-pending'));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.target === section) {
        section.classList.toggle('is-snowing', entry.isIntersecting);
        return;
      }

      if (!entry.isIntersecting) return;

      const card = entry.target;
      observer.unobserve(card);
      card.classList.remove('is-pending');
      card.classList.add('is-entering');
    });
  }, { threshold: 0.1 });

  observer.observe(section);
  cards.forEach(card => observer.observe(card));
}

export function initInnerShift() {
  const section = document.querySelector('#inner-shift');
  if (!section) return;

  const faceFeatures = section.querySelector('#inner-shift-face-features');
  const faceMorph = section.querySelector('.inner-shift__face-morph');
  const settleFace = () => {
    if (faceFeatures && faceFeatures.dataset.elated) {
      faceFeatures.setAttribute('d', faceFeatures.dataset.elated);
    }
  };
  const startFaceMorph = () => {
    if (faceMorph && typeof faceMorph.beginElement === 'function') {
      faceMorph.beginElement();
    } else {
      settleFace();
    }
  };

  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !('IntersectionObserver' in window)
  ) {
    section.classList.add('is-visible');
    settleFace();
    return;
  }

  section.classList.add('is-ready');
  const observer = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;

    section.classList.add('is-visible');
    startFaceMorph();
    observer.disconnect();
  }, { threshold: 0.28 });

  observer.observe(section);
}
