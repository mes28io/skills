// Skill Drop #2 — paywall-that-converts
window.DROP = {
  num: 2, count: 6,
  skill: 'paywall-that-converts',
  tagline: 'a free skill for Claude Code and any agent.',
  caption: ['Same paywall. Same prompt.', 'One skill.'],
  headline: ['Same paywall.', 'One skill.'],
  endTitle: ['Paywalls that convert', 'through trust.'],
  beforeLine: 'Built without the skill.',
  labels: ['tricks', 'trust'],
  accent: '#2F5BFF',
  palette: ['#2F5BFF', '#C9D6FF', '#ffffff', '#E6E8EF', '#8FA8FF', '#DDE4FF'],
  cmd: 'npx skills add mes28io/skills --skill paywall-that-converts',
  tags: ['12 rules', 'Free', 'Open source'],
  url: 'github.com/mes28io/skills',
  mark: `<svg viewBox="0 0 92 92"><rect x="14" y="14" width="56" height="64" rx="12" fill="none" stroke="#111" stroke-width="5"/>
    <rect x="24" y="26" width="24" height="5" rx="2.5" fill="#111"/><rect x="24" y="38" width="36" height="9" rx="4.5" fill="#d6dae6"/><rect x="24" y="52" width="36" height="9" rx="4.5" fill="#d6dae6"/>
    <circle cx="68" cy="66" r="18" fill="#2F5BFF" stroke="#fff" stroke-width="5"/><path d="M68 56v20M73 60.5c-1-1.5-2.6-2.2-5-2.2-3 0-4.8 1.4-4.8 3.6 0 5.2 10.2 2.6 10.2 7.8 0 2.2-2 3.8-5.2 3.8-2.6 0-4.6-1-5.6-2.6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`,
  css: ['app/paywall.css'],
  js: ['app/paywall.js'],
  screens: () => ({ before: window.LUMEN.cheap, after: window.LUMEN.pro, meta: window.LUMEN.meta }),
};
if (typeof module !== 'undefined') module.exports = window.DROP;
