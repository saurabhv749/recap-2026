import anime from 'animejs';

// Simple CSV Parser
function parseCSV(text) {
  const lines = text.trim().split('\n');
  const headers = lines[0].split(',').map(h => h.trim());
  return lines.slice(1).map(line => {
    const values = line.split(',').map(v => v.trim());
    let obj = {};
    headers.forEach((h, i) => {
      obj[h] = values[i];
    });
    return obj;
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

    const countries = parseCSV(await countryRes.text());
    const cities = parseCSV(await cityRes.text());
    const languages = parseCSV(await langRes.text());
    const cefrScores = parseCSV(await cefrRes.text());

  } catch (err) {
    console.error('Error loading 2026 recap data:', err);
  }
}


document.addEventListener('DOMContentLoaded', loadData);
