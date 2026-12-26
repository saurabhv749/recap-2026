const SVG_NS = 'http://www.w3.org/2000/svg';

const SERIES = [
  { key: 'core', label: 'Core', color: '#8338ec' },
  { key: 'speaking', label: 'Speaking', color: '#bc4749' },
  { key: 'writing', label: 'Writing', color: '#283618' }
];

function levelFor(score) {
  if (score >= 500) return 'C1 Advanced';
  if (score >= 400) return 'B2 Upper Intermediate';
  if (score >= 300) return 'B1 Intermediate';
  if (score >= 200) return 'A2 Elementary';
  return 'Below A2';
}

function createSvgElement(name, attributes = {}) {
  const element = document.createElementNS(SVG_NS, name);
  Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
  return element;
}

function parseScoreCSV(text) {
  const [headerLine, ...lines] = text.trim().split(/\r?\n/);
  const headers = headerLine.split(',').map(header => header.trim());

  return lines.map(line => {
    const values = line.split(',').map(value => value.trim());
    const row = {};
    headers.forEach((header, index) => row[header] = values[index]);

    const dateMatch = row.date.match(/[A-Za-z]+$/);
    row.month = dateMatch ? dateMatch[0] : row.date;
    row.monthKey = row.month.toLowerCase();
    row.core = Number(row.core);
    row.speaking = Number(row.speaking);
    row.writing = Number(row.writing);
    return row;
  });
}

export async function initCEFRChart() {
  const svg = document.querySelector('#cefr-chart');
  const tooltip = document.querySelector('#cefr-tooltip');
  if (!svg || !tooltip) return;

  let rows;
  try {
    const base = import.meta.env.BASE_URL;
    const response = await fetch(`${base}data/CEFR-Score.csv`);
    if (!response.ok) throw new Error(`CEFR data returned ${response.status}`);
    rows = parseScoreCSV(await response.text());
  } catch (error) {
    console.error('Error loading CEFR score data:', error);
    return;
  }

  const monthlyRows = [];
  rows.forEach(row => {
    const existing = monthlyRows.find(item => item.monthKey === row.monthKey);
    if (existing) {
      SERIES.forEach(({ key }) => {
        existing[key] = Math.max(existing[key], row[key]);
      });
    } else {
      monthlyRows.push({ ...row });
    }
  });

  const plot = { left: 74, right: 748, top: 36, bottom: 452 };
  const scoreRange = { min: 300, max: 600 };
  const months = monthlyRows.map(row => row.month);
  const x = index => plot.left +
    (index / Math.max(months.length - 1, 1)) * (plot.right - plot.left);
  const y = score => plot.bottom -
    ((score - scoreRange.min) / (scoreRange.max - scoreRange.min)) * (plot.bottom - plot.top);

  [300, 400, 500, 600].forEach(score => {
    const line = createSvgElement('line', {
      x1: plot.left,
      x2: plot.right,
      y1: y(score),
      y2: y(score),
      class: score === 300 || score === 400 ? 'cefr__threshold' : 'cefr__grid-line'
    });
    svg.append(line);

    const label = createSvgElement('text', {
      x: plot.left - 14,
      y: y(score) + 4,
      'text-anchor': 'end',
      class: 'cefr__axis-label'
    });
    label.textContent = String(score);
    svg.append(label);
  });

  months.forEach((month, index) => {
    const label = createSvgElement('text', {
      x: x(index),
      y: 18,
      'text-anchor': 'middle',
      class: 'cefr__month-label'
    });
    label.textContent = month.toUpperCase();
    svg.append(label);
  });

  const thresholdLabels = [
    { score: 300, label: 'B1', offset: -8 },
    { score: 400, label: 'B2', offset: 22 }
  ];

  thresholdLabels.forEach(({ score, label, offset }) => {
    const thresholdLabel = createSvgElement('text', {
      x: plot.right,
      y: y(score) + offset,
      'text-anchor': 'end',
      class: 'cefr__threshold-label'
    });
    thresholdLabel.textContent = label;
    svg.append(thresholdLabel);
  });

  const milestones = [];

  SERIES.forEach(series => {
    const path = createSvgElement('path', {
      class: `cefr__line cefr__line--${series.key}`,
      stroke: series.color,
      'fill': 'none'
    });
    const pathData = monthlyRows.map((row, index) =>
      `${index === 0 ? 'M' : 'L'} ${x(index)} ${y(row[series.key])}`
    ).join(' ');
    path.setAttribute('d', pathData);
    svg.append(path);

    const lastIndex = monthlyRows.length - 1;
    const latestScore = monthlyRows[lastIndex][series.key];
    const endMarker = createSvgElement('circle', {
      cx: x(lastIndex),
      cy: y(latestScore),
      r: 8,
      fill: series.color,
      class: `cefr__endpoint cefr__endpoint--${series.key}`,
      'aria-hidden': 'true'
    });
    svg.append(endMarker);

    const endLabel = createSvgElement('text', {
      x: x(lastIndex) + 18,
      y: y(latestScore) + 4,
      class: `cefr__end-label cefr__end-label--${series.key}`
    });
    endLabel.textContent = series.label;
    svg.append(endLabel);

    let previousLevel = null;
    monthlyRows.forEach((row, index) => {
      const score = row[series.key];
      const level = levelFor(score);
      const isNewLevel = level !== previousLevel;

      if (isNewLevel) {
        previousLevel = level;
        milestones.push({ series, row, index, score, level });
      }

      const point = createSvgElement('circle', {
        cx: x(index),
        cy: y(score),
        r: 5.5,
        fill: series.color,
        class: `cefr__point cefr__point--${series.key}`,
        tabindex: '0',
        role: 'button',
        'aria-label': `${series.label}, ${row.month}: ${score}, ${level}`
      });
      svg.append(point);

      const showTooltip = () => {
        tooltip.hidden = false;
        tooltip.className = `cefr__tooltip cefr__tooltip--${series.key}`;
        tooltip.innerHTML =
          `<span>${row.month.toUpperCase()} · ${series.label}</span>` +
          `<strong>${score}</strong>` +
          `<em>${level}</em>`;

        const chartRect = svg.getBoundingClientRect();
        const wrapRect = svg.parentElement.getBoundingClientRect();
        const pointX = (x(index) / 900) * chartRect.width + (chartRect.left - wrapRect.left);
        const pointY = (y(score) / 520) * chartRect.height + (chartRect.top - wrapRect.top);
        tooltip.style.left = `${pointX}px`;
        tooltip.style.top = `${pointY}px`;
      };

      point.addEventListener('mouseenter', showTooltip);
      point.addEventListener('focus', showTooltip);
      point.addEventListener('mouseleave', () => {
        tooltip.hidden = true;
      });
      point.addEventListener('blur', () => {
        tooltip.hidden = true;
      });

      if (isNewLevel) {
        const halo = createSvgElement('circle', {
          cx: x(index),
          cy: y(score),
          r: 12,
          fill: 'none',
          stroke: series.color,
          class: 'cefr__milestone-halo',
          'pointer-events': 'none'
        });
        svg.append(halo);
        point.dataset.level = level;
        point.dataset.showTooltip = 'true';
      }
    });
  });

  const chartSection = document.querySelector('#cefr');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    chartSection.classList.add('is-visible');
    return;
  }

  if (!('IntersectionObserver' in window)) {
    chartSection.classList.add('is-visible');
    return;
  }

  const observer = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    chartSection.classList.add('is-visible');

    milestones.forEach((milestone, index) => {
      window.setTimeout(() => {
        const point = svg.querySelector(
          `.cefr__point--${milestone.series.key}[cx="${x(milestone.index)}"][cy="${y(milestone.score)}"]`
        );
        if (!point) return;
        point.dispatchEvent(new Event('mouseenter'));
      }, 300 + index * 850);

      window.setTimeout(() => {
        tooltip.hidden = true;
      }, 1050 + index * 850);
    });

    observer.disconnect();
  }, { threshold: 0.35 });
  observer.observe(chartSection);
}
