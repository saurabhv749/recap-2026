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
});
