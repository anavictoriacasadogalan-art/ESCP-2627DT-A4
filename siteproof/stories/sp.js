/*
 * Loads the app's own scripts for the stories, in the same order as index.html,
 * and prepares fictional demo data to render the components with.
 */
import '../src/store.js';
import '../src/scenes.js';
import '../src/seed.js';
import '../src/ui.js';

export const SP = window.SP;
export const ui = SP.ui;
export const H = SP.store;

export const NOW = new Date();
export const TODAY = H.localDate(NOW);
export const demo = SP.seed(NOW, { localDate: H.localDate, addDays: H.addDays });
export const users = demo.users;
export const issue = (id) => demo.issues.find((i) => i.id === id);

/** Wraps a component in a column as wide as the worker screens. */
export const narrow = (html) => `<div style="max-width:560px">${html}</div>`;
