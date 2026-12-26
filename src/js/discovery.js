import { createGlobe } from 'globedots';
import { land } from 'globedots/land';

const countryFlagClasses = {
  India: 'in',
  'United States': 'us',
  Germany: 'de',
  China: 'cn',
  France: 'fr'
};

function activeUsers(row) {
  const value = Number(row['Active users']);
  return Number.isFinite(value) && value >= 0 ? value : 0;
}

function renderLanguages(rows) {
  const list = document.querySelector('#discovery-languages');
  const status = document.querySelector('#discovery-status');
  const count = document.querySelector('#discovery-language-count');
  const leader = document.querySelector('#discovery-language-leader');
  const leaderShare = document.querySelector('#discovery-language-share');
  if (!list || !status || !count || !leader || !leaderShare) return;

  const languages = rows
    .map(row => ({
      name: row.Language,
      active: activeUsers(row),
      newUsers: Number(row['New users']) || 0
    }))
    .filter(row => row.name && row.active > 0)
    .sort((a, b) => b.active - a.active);

  const total = languages.reduce((sum, language) => sum + language.active, 0);
  if (!total || !languages.length) {
    throw new Error('Language report contains no active users.');
  }

  count.textContent = `${languages.length} LANGUAGES`;
  leader.textContent = languages[0].name;
  leaderShare.textContent = `${(languages[0].active / total * 100).toFixed(1)}%`;

  const visible = languages.slice(0, 5);
  const remaining = languages.slice(5);
  if (remaining.length) {
    visible.push({
      name: `Other (${remaining.length})`,
      active: remaining.reduce((sum, language) => sum + language.active, 0),
      newUsers: remaining.reduce((sum, language) => sum + language.newUsers, 0)
    });
  }

  const fragment = document.createDocumentFragment();
  visible.forEach(language => {
    const share = language.active / total * 100;
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'discovery__language-item';
    row.style.setProperty('--share', `${share}%`);
    row.dataset.tooltip = `${language.name}: ${share.toFixed(1)}% · ${language.active} active · ${language.newUsers} new`;
    row.setAttribute(
      'aria-label',
      `${language.name}, ${share.toFixed(1)} percent: ${language.active} active users, ${language.newUsers} new users`
    );

    const label = document.createElement('span');
    label.className = 'discovery__language-row';
    const name = document.createElement('span');
    name.textContent = language.name;
    const percent = document.createElement('strong');
    percent.textContent = `${share.toFixed(1)}%`;
    label.append(name, percent);

    const track = document.createElement('span');
    track.className = 'discovery__language-track';
    const fill = document.createElement('span');
    fill.className = 'discovery__language-fill';
    track.append(fill);
    row.append(label, track);
    fragment.append(row);
  });

  list.replaceChildren(fragment);
  status.hidden = true;
}

function renderCountries(rows) {
  const list = document.querySelector('#discovery-countries');
  const count = document.querySelector('#discovery-country-count');
  if (!list || !count) return;

  const countries = rows
    .map(row => ({
      name: row.Country,
      active: activeUsers(row)
    }))
    .filter(row => row.name && row.name !== '(not set)' && row.active > 0)
    .sort((a, b) => b.active - a.active);

  count.textContent = `${countries.length} COUNTRIES`;
  const fragment = document.createDocumentFragment();

  countries.slice(0, 5).forEach(country => {
    const item = document.createElement('li');
    item.className = 'discovery__country';

    const flag = document.createElement('span');
    const flagCode = countryFlagClasses[country.name];
    if (flagCode) {
      flag.className = `discovery__flag discovery__flag--${flagCode}`;
      flag.setAttribute('aria-hidden', 'true');
    } else {
      flag.className = 'discovery__flag discovery__flag--default';
      flag.textContent = '✳';
      flag.setAttribute('aria-hidden', 'true');
    }

    const name = document.createElement('span');
    name.className = 'discovery__country-name';
    name.textContent = country.name;

    const active = document.createElement('span');
    active.className = 'discovery__country-count';
    active.textContent = country.active.toLocaleString();
    item.append(flag, name, active);
    fragment.append(item);
  });

  list.replaceChildren(fragment);
}

async function renderGlobe(rows) {
  const globe = document.querySelector('#discovery-globe');
  const cityName = document.querySelector('#discovery-city-name');
  const cityUsers = document.querySelector('#discovery-city-users');
  if (!globe || !cityName || !cityUsers) return;

  const cities = rows
    .map(row => ({
      name: row.City,
      active: activeUsers(row),
      lat: Number(row.lat),
      lon: Number(row.lon)
    }))
    .filter(city =>
      city.name &&
      city.active > 0 &&
      Number.isFinite(city.lat) &&
      Number.isFinite(city.lon) &&
      Math.abs(city.lat) <= 90 &&
      Math.abs(city.lon) <= 180
    )
    .sort((a, b) => b.active - a.active)
  // .slice(0, 60);

  if (!cities.length) {
    throw new Error('City report contains no valid coordinates.');
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const interactiveGlobe = createGlobe(globe, {
    camera: { lat: 20, lng: 65, altitude: 1.65 },
    autoRotate: 0,
    style: {
      base: '#101c31',
      dot: '#5b747e',
      glow: '#c3e9fc',
      night: 0.65,
      dataColor: '#67cef3',
      graticule: 30,
      graticuleColor: '#91b5cf',
      graticuleOpacity: 0.3,
      oceanDots: 0.01,
      rim: 0.34,
      diffuse: 2.4,
      dotRatio: 0.40,
      dotPitch: 5
    }
  });
  interactiveGlobe.setSun(new Date());
  const [landMask, landWidth, landHeight] = await land();
  interactiveGlobe.setLand(landMask, landWidth, landHeight);

  let selectedIndex = -1;
  function selectCity(index) {
    const city = cities[index];
    if (!city || index === selectedIndex) return;
    selectedIndex = index;
    cityName.textContent = city.name;
    cityUsers.textContent = `${city.active.toLocaleString()} active`;
    interactiveGlobe.setMarkers(cities.map((marker, markerIndex) => ({
      lat: marker.lat,
      lng: marker.lon,
      size: Math.min(0.024, 0.007 + Math.sqrt(marker.active) * 0.0020),
      color: markerIndex === index ? '#ffe0ad' : '#bdeafa',
      shape: markerIndex === index ? 'ring' : 'dot',
      title: `${marker.name} · ${marker.active.toLocaleString()} active users`
    })));
  }

  await interactiveGlobe.ready;

  const initiallyVisibleCity = cities.findIndex(city =>
    interactiveGlobe.project(city.lat, city.lon).visible
  );
  selectCity(initiallyVisibleCity >= 0 ? initiallyVisibleCity : 0);

  interactiveGlobe.on('click', hit => {
    if (hit && hit.marker >= 0) selectCity(hit.marker);
  });

  document.querySelectorAll('.discovery__rotate').forEach(button => {
    button.addEventListener('click', () => {
      const currentLongitude = interactiveGlobe.camera.lng;
      const nextLongitude = ((currentLongitude + Number(button.dataset.rotate) + 540) % 360) - 180;
      interactiveGlobe.setCamera({ lng: nextLongitude });
    });
  });

  let isVisible = false;
  const updateRotation = () => {
    interactiveGlobe.setAutoRotate(isVisible && !reducedMotion.matches ? 8 : 0);
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      isVisible = entries[0].isIntersecting;
      updateRotation();
    }, { threshold: 0.3 });
    observer.observe(document.querySelector('#discovery') || globe);
  }

  if (typeof reducedMotion.addEventListener === 'function') {
    reducedMotion.addEventListener('change', updateRotation);
  } else {
    reducedMotion.addListener(updateRotation);
  }
}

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

export async function loadData() {
  try {
    const base = import.meta.env.BASE_URL;
    const [countryRes, cityRes, langRes] = await Promise.all([
      fetch(`${base}data/Country-clean.csv`),
      fetch(`${base}data/City-clean.csv`),
      fetch(`${base}data/Language-clean.csv`)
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

export async function initDiscovery(data) {
  renderLanguages(data.languages);
  renderCountries(data.countries);
  await renderGlobe(data.cities);
}


