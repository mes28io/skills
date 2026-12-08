// Skill Drop #3 — onboarding-that-sticks
window.DROP = {
  num: 3, count: 6,
  skill: 'onboarding-that-sticks',
  tagline: 'a free skill for Claude Code and any agent.',
  caption: ['Same onboarding. Same prompt.', 'One skill.'],
  headline: ['Same onboarding.', 'One skill.'],
  endTitle: ['Onboarding people', 'actually finish.'],
  beforeLine: 'Built without the skill.',
  labels: ['bounce', 'stick'],
  accent: '#D6336C',
  palette: ['#D6336C', '#F6B9CD', '#ffffff', '#FCE9EF', '#F08CAE', '#FFE3EB'],
  cmd: 'npx skills add mes28io/skills --skill onboarding-that-sticks',
  tags: ['12 rules', 'Free', 'Open source'],
  url: 'github.com/mes28io/skills',
  mark: `<svg viewBox="0 0 92 92"><path d="M18 72h14V56h14V40h14" fill="none" stroke="#111" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M62 40V14" stroke="#111" stroke-width="5" stroke-linecap="round"/><path d="M62 15h18l-5 7 5 7H62z" fill="#D6336C" stroke="#D6336C" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="18" cy="72" r="6" fill="#D6336C"/></svg>`,
  css: ['app/onboarding.css'],
  js: ['app/onboarding.js'],
  screens: () => ({ before: window.PARLA.cheap, after: window.PARLA.pro, meta: window.PARLA.meta }),
};
if (typeof module !== 'undefined') module.exports = window.DROP;
