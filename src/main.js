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
  initDecemberBreath
} from './js/animations.js';
import { initCEFRChart } from './js/charts.js';

function parseCSV(text) {
  const lines = text.trim().split('\n');
  const headers = lines[0].split(',').map(header => header.trim());

  return lines.slice(1).map(line => {
    const values = line.split(',').map(value => value.trim());
    const row = {};
    headers.forEach((header, index) => {
      row[header] = values[index];
    });
    return row;
  });
}

async function loadData() {
  try {
    const [countryRes, cityRes, langRes, cefrRes] = await Promise.all([
      fetch('/data/Country-clean.csv'),
      fetch('/data/City-clean.csv'),
      fetch('/data/Language-clean.csv'),
      fetch('/data/CEFR-Score.csv')
    ]);

    parseCSV(await countryRes.text());
    parseCSV(await cityRes.text());
    parseCSV(await langRes.text());
    parseCSV(await cefrRes.text());
  } catch (error) {
    console.error('Error loading 2026 recap data:', error);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadData();
  initHeroViewportAnimation();
  initParticleField();
  initSectionReveal();
  initRepoInteractions();
  initAgentTerminal();
  initHarnessFlow();
  initWordsInMotion();
  initDecemberBreath();
  initCEFRChart();
});
