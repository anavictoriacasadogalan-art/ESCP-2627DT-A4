import { ui } from './sp.js';

export default {
  title: 'Components/Button',
  render: (args) => ui.button(args),
  argTypes: {
    variant: { control: 'select', options: ['', 'primary', 'dark', 'danger', 'ghost'], description: 'Visual weight. Primary (safety yellow) is the one main action on a screen.' },
    size: { control: 'select', options: ['', 'sm'] },
    icon: { control: 'select', options: ['', ...Object.keys(ui.ICONS)] },
    block: { control: 'boolean', description: 'Full width, used for the main action at the bottom of phone screens.' },
    disabled: { control: 'boolean' },
    label: { control: 'text' }
  },
  args: { label: 'Send to site manager', variant: 'primary', icon: 'send', size: '', block: false, disabled: false }
};

export const Primary = {};
export const Default = { args: { label: 'Add update', variant: '', icon: 'note' } };
export const Danger = { args: { label: 'Reset demo data', variant: 'danger', icon: 'reset' } };
export const Ghost = { args: { label: 'Remove', variant: 'ghost', icon: 'x', size: 'sm' } };
export const Disabled = { args: { label: 'Time asked', variant: '', icon: 'calendar', disabled: true } };
export const FullWidth = { name: 'Full width', args: { label: 'Switch user', variant: '', icon: 'logout', block: true } };
