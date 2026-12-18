// A small stand-in for the dashboard runtime the page was first built on.
// It loads data/books.csv, runs the derived calculations in order, and
// redraws every [data-draw] element when the data arrives or the page resizes.
window.dash = (() => {
  const loaders = new Map();
  const calcs = new Map();
  const draws = new Map();
  const listeners = [];
  const state = new Map();

  const set = (name, value) => state.set(name, value);
  const data = (name) => state.get(name) || {status: 'loading'};

  const render = () => {
    document.querySelectorAll('[data-draw]').forEach((el) => {
      const fn = draws.get(el.dataset.draw);
      if (fn) fn(el);
    });
    listeners.forEach((fn) => fn());
  };

  const readCsv = async (url) => {
    const res = await fetch(url, {cache: 'no-cache'});
    if (!res.ok) throw new Error(`${url}: ${res.status}`);
    return d3.csvParse(await res.text());
  };

  const start = async () => {
    for (const [name, def] of loaders) {
      try {
        const rows = await readCsv(def.url);
        const read = {sheet: async () => ({data: rows, truncated: false, meta: {}})};
        const out = await def.fn({answer: null, read});
        set(name, {status: 'ok', data: out.data});
      } catch (err) {
        console.error(err);
        set(name, {status: 'error', error: err});
        if (location.protocol === 'file:') {
          const note = document.getElementById('file-note');
          if (note) note.hidden = false;
        }
      }
    }
    for (const [name, def] of calcs) {
      const inputs = def.inputs.map(data);
      if (inputs.some((d) => d.status !== 'ok')) {
        set(name, {status: inputs.some((d) => d.status === 'error') ? 'error' : 'loading'});
        continue;
      }
      try {
        set(name, {status: 'ok', data: def.fn(...inputs.map((d) => d.data))});
      } catch (err) {
        console.error(err);
        set(name, {status: 'error', error: err});
      }
    }
    render();
  };

  let lastWidth = 0;
  let timer = 0;
  window.addEventListener('resize', () => {
    if (window.innerWidth === lastWidth) return;
    lastWidth = window.innerWidth;
    clearTimeout(timer);
    timer = setTimeout(render, 120);
  });

  return {
    loader(name, def) {
      loaders.set(name, {url: 'data/books.csv', ...def});
      set(name, {status: 'loading'});
    },
    calc(name, def) {
      calcs.set(name, def);
      set(name, {status: 'loading'});
    },
    draw(name, fn) {
      draws.set(name, fn);
    },
    onData(fn) {
      listeners.push(fn);
    },
    data,
    colors: ['var(--chart-1)', 'var(--chart-2)'],
    start() {
      lastWidth = window.innerWidth;
      return start();
    },
  };
})();
