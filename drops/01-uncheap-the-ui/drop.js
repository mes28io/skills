// Skill Drop #1 — uncheap-the-ui
window.DROP = {
  num: 1, count: 7,
  skill: 'uncheap-the-ui',
  tagline: 'A Claude Code skill that makes agent-built UI feel premium.',
  caption: ['Same app. Same prompt.', 'One skill.'],
  labels: ['cheap', 'uncheap'],
  accent: '#FF5A1F',
  palette: ['#FF5A1F', '#1C1917', '#FFD9C7', '#ffffff', '#E8E1D9', '#FFB48A'],
  cmd: 'npx skills add mes28io/skills --skill uncheap-the-ui',
  tags: ['12 rules', 'SwiftUI · React Native · Web', 'Free & open source'],
  url: 'github.com/mes28io/skills',
  mark: `<svg viewBox="0 0 92 92"><rect x="22" y="8" width="44" height="76" rx="11" fill="none" stroke="#111" stroke-width="5"/>
    <rect x="35" y="16" width="18" height="4" rx="2" fill="#111"/><rect x="31" y="34" width="26" height="5" rx="2.5" fill="#d4d6d9"/><rect x="31" y="45" width="18" height="5" rx="2.5" fill="#d4d6d9"/>
    <circle cx="66" cy="68" r="17" fill="#FF5A1F" stroke="#fff" stroke-width="5"/><path d="m58.5 68.5 5 5 10-10.5" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  css: ['app/styles.css', 'app/premium.css'],
  js: ['app/screens.js', 'app/premium.js'],
  screens: () => ({ before: window.BASKET.cheap, after: window.BASKET.uncheap, meta: window.BASKET.meta }),
};
if (typeof module !== 'undefined') module.exports = window.DROP;
