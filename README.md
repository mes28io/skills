# mes28io/skills

**Daily skill drops that make your coding agent ship better apps.** Each drop is a free skill for Claude Code (or any agent that reads skills), plus a before/after example built from the same prompt — with and without the skill.

| # | Skill | What it fixes | Install |
|---|-------|---------------|---------|
| 1 | [**uncheap-the-ui**](plugins/uncheap-the-ui/skills/uncheap-the-ui/SKILL.md) | The 12 tiny details that make agent-built UI feel cheap | `npx skills add mes28io/skills --skill uncheap-the-ui` |
| 2 | [**paywall-that-converts**](plugins/paywall-that-converts/skills/paywall-that-converts/SKILL.md) | Paywalls that convert through trust, not dark patterns | `npx skills add mes28io/skills --skill paywall-that-converts` |
| 3 | [**onboarding-that-sticks**](plugins/onboarding-that-sticks/skills/onboarding-that-sticks/SKILL.md) | Onboarding that gets new users to a first win before it asks for anything | `npx skills add mes28io/skills --skill onboarding-that-sticks` |

![Drop #3 before/after](drops/03-onboarding-that-sticks/before-after.gif)

## Install

**Any agent (skills CLI)** — pick one skill, or omit `--skill` to choose interactively:

```bash
npx skills add mes28io/skills --skill onboarding-that-sticks
```

**Claude Code plugins**

```
/plugin marketplace add mes28io/skills
/plugin install onboarding-that-sticks@mes28io-skills
```

**Manual** — copy any `plugins/<name>/skills/<name>/` folder into `~/.claude/skills/`.

## See the difference

Every drop folder has the example app, built twice:

- [`drops/01-uncheap-the-ui`](drops/01-uncheap-the-ui) — "Basket", a grocery app
- [`drops/02-paywall-that-converts`](drops/02-paywall-that-converts) — "Lumen", a photo editor's paywall moments
- [`drops/03-onboarding-that-sticks`](drops/03-onboarding-that-sticks) — "Parla", a language app's first run

Open `tools/video/gallery.html?drop=../../drops/<folder>` in a browser to compare every screen side by side.

## Want your app roasted?

Reply to any drop on X with a screenshot — I'll run the skill on it and send back your top 3 fixes.

## License

MIT
