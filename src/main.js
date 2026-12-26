import './css/variables.css';
import './css/base.css';
import './css/layout.css';
import './css/components.css';
import './css/animations.css';
import {
  initHeroViewportAnimation,
  initParticleField,
  initSectionReveal,
  initRepoInteractions,
  initAgentTerminal,
  initHarnessFlow,
  initWordsInMotion,
  initDecemberBreath,
  initYoutubeRecap,
  initInnerShift
} from './js/animations.js';
import { initCEFRChart } from './js/charts.js';

async function initSiteLoader() {
  const loader = document.querySelector('#site-loader');
  if (!loader) {
    console.error('Site loader element was not found.');
    document.documentElement.classList.remove('is-loading');
    document.body.classList.remove('is-loading');
    return;
  }

  loader.classList.add('is-active');
  await new Promise(resolve => window.setTimeout(resolve, 3000));

  loader.classList.add('is-exiting');
  document.documentElement.classList.remove('is-loading');
  document.body.classList.remove('is-loading');
  window.setTimeout(() => {
    loader.hidden = true;
  }, 550);
}

document.addEventListener('DOMContentLoaded', () => {
  initSiteLoader().then(() => {
    initHeroViewportAnimation();
    initParticleField();
    initSectionReveal();
    initRepoInteractions();
    initAgentTerminal();
    initHarnessFlow();
    initWordsInMotion();
    initDecemberBreath();
    initYoutubeRecap();
    initInnerShift();
    initCEFRChart();
  });

  // Dynamically load discovery logic when #discovery section enters viewport
  const discoverySection = document.querySelector('section#discovery');
  if (discoverySection) {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        import('./js/discovery.js')
          .then(({ loadData }) => loadData())
          .catch(err => console.error('Failed to load discovery.js:', err));
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    observer.observe(discoverySection);
  }

  // Add keyboard nav
  const sections = Array.from(document.querySelectorAll("section"));

  let currentIndex = 0;

  function getClosestSectionIndex() {
    let closestIdx = 0;
    let minDistance = Infinity;

    sections.forEach((section, idx) => {
      const distance = Math.abs(section.getBoundingClientRect().top);
      if (distance < minDistance) {
        minDistance = distance;
        closestIdx = idx;
      }
    });

    return closestIdx;
  }

  document.addEventListener("keydown", (event) => {
    if (!event.shiftKey) return;
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;

    // Ignore if the user is typing in a form control or editable area
    const tag = event.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || event.target.isContentEditable) {
      return;
    }

    event.preventDefault(); // Stops native page scrolling from fighting smooth jump

    currentIndex = getClosestSectionIndex(); // section in view

    if (event.key === "ArrowDown") {
      currentIndex = Math.min(currentIndex + 1, sections.length - 1);
    } else if (event.key === "ArrowUp") {
      currentIndex = Math.max(currentIndex - 1, 0);
    }

    sections[currentIndex]?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
