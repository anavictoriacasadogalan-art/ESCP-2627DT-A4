/**
 * Storybook configuration for the SiteProof component catalogue.
 * The stories render the same functions the app uses (src/ui.js) with the
 * same stylesheet (src/styles.css), so the catalogue cannot drift from the app.
 */
const config = {
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.js'],
  addons: ['@storybook/addon-docs'],
  framework: { name: '@storybook/html-vite', options: {} },
  // Storybook 11 reads the sidebar order here (it no longer uses parameters.options.storySort).
  storySorts: [{ order: ['Introduction', 'Foundations', 'Components', 'Patterns'] }],
  core: { disableTelemetry: true }
};

export default config;
