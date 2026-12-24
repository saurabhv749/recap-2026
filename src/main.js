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
import { initDiscovery } from './js/discovery.js';

function parseCSV(text) {
  const rows = [];
  let row = [];
  let value = '';
  let quoted = false;
  const source = text.replace(/^\uFEFF/, '');

  for (let index = 0; index < source.length; index += 1) {
    const character = source[index];

    if (quoted) {
      if (character === '"' && source[index + 1] === '"') {
        value += '"';
        index += 1;
      } else if (character === '"') {
        quoted = false;
      } else {
        value += character;
      }
    } else if (character === '"') {
      quoted = true;
    } else if (character === ',') {
      row.push(value.trim());
      value = '';
    } else if (character === '\n' || character === '\r') {
      if (character === '\r' && source[index + 1] === '\n') index += 1;
      row.push(value.trim());
      rows.push(row);
      row = [];
      value = '';
    } else {
      value += character;
    }
  }

  if (value.length || row.length) {
    row.push(value.trim());
    rows.push(row);
  }

  const headers = rows.shift();
  if (!headers) return [];

  return rows
    .filter(values => values.some(cell => cell !== ''))
    .map(values => Object.fromEntries(
      headers.map((header, index) => [header, values[index] || ''])
    ));
}

async function loadData() {
  try {
    const [countryRes, cityRes, langRes] = await Promise.all([
      fetch('/data/Country-clean.csv'),
      fetch('/data/City-clean.csv'),
      fetch('/data/Language-clean.csv')
    ]);

    for (const response of [countryRes, cityRes, langRes]) {
      if (!response.ok) {
        throw new Error(`Could not load discovery data (${response.status} ${response.url}).`);
      }
    }

    const [countries, cities, languages] = await Promise.all([
      countryRes.text(),
      cityRes.text(),
      langRes.text()
    ]);

    await initDiscovery({
      countries: parseCSV(countries),
      cities: parseCSV(cities),
      languages: parseCSV(languages)
    });
  } catch (error) {
    console.error('Error loading 2026 recap data:', error);
    const status = document.querySelector('#discovery-status');
    if (status) {
      status.hidden = false;
      status.textContent = 'Visit data or the interactive globe could not be loaded.';
    }
    const cityName = document.querySelector('#discovery-city-name');
    const cityUsers = document.querySelector('#discovery-city-users');
    if (cityName) cityName.textContent = 'The interactive globe could not be loaded.';
    if (cityUsers) cityUsers.textContent = 'Check browser WebGL2 support.';
  }
}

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
  loadData();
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

});
