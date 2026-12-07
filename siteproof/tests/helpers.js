/*
 * Test helpers: an in-memory stand-in for localStorage/sessionStorage and a
 * store created at a fixed time, so every test sees the same demo data.
 */
const H = require('../src/store.js');
const seed = require('../src/seed.js');

/** Fixed "now" for all tests: Monday 7 December 2026, 10:00 local time. */
const NOW = new Date(2026, 11, 7, 10, 0, 0);

function memoryStorage(initial = {}) {
  const data = Object.assign({}, initial);
  return {
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => { data[k] = String(v); },
    removeItem: (k) => { delete data[k]; },
    dump: () => data
  };
}

/** A storage whose every write fails, like a browser that blocks storage or is full. */
function brokenStorage() {
  return {
    getItem: () => null,
    setItem: () => { throw new Error('QuotaExceededError'); },
    removeItem: () => {}
  };
}

function makeStore({ storage = memoryStorage(), session = memoryStorage(), now = NOW } = {}) {
  let clock = now;
  const store = H.createStore(seed, storage, () => clock, session);
  return { store, storage, session, setNow: (d) => { clock = d; } };
}

/** Plain report input that passes validation. */
function report(overrides = {}) {
  return Object.assign({
    title: 'Cracked tile',
    category: 'Workmanship',
    building: 'A',
    floor: 'Floor 2',
    room: 'A-204',
    detail: 'Next to the shower',
    description: 'Tile next to the shower is cracked diagonally.',
    observedAt: new Date(NOW.getTime() - 3600000).toISOString(),
    observedUnknown: false,
    cause: '',
    causeUnknown: true,
    hazard: false,
    photo: null
  }, overrides);
}

module.exports = { H, seed, NOW, memoryStorage, brokenStorage, makeStore, report };
