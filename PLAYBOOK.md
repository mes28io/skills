# Daily drop playbook

One drop = one skill + one before/after video + one post. Target: under 2 hours with an agent.

## 1. Pick the skill (10 min)
A topic where agents reliably produce something *recognizably* worse than a senior designer/dev would.
Good: paywalls, onboarding, empty states, settings, App Store screenshots, landing pages, forms, notifications copy.
Test: can you show the difference in one phone screen? If not, pick another.

## 2. Write the skill (30 min)
`plugins/<name>/skills/<name>/SKILL.md` + `plugins/<name>/.claude-plugin/plugin.json`, then add it to
`.claude-plugin/marketplace.json` and the README table.
Format that works: one-line philosophy → 10–12 rules, each with **Cheap** and **Premium** examples → review checklist → output format.

## 3. Build the example app twice (45 min)
`drops/NN-<name>/app/` — 5–7 screens. The "before" should be what an agent really ships without guidance (not a strawman);
the "after" applies the rules and looks genuinely premium. Give the after-version real content (illustrations, real-looking data).
Then `drops/NN-<name>/drop.js` (copy from the last drop: number, labels, accent, palette, command, mark).

## 4. Review, then render (15 min)
```bash
open "tools/video/gallery.html?drop=../../drops/NN-<name>"   # check every screen side by side
tools/video/make.sh drops/NN-<name> --test                  # review frames -> drops/NN-<name>/.review/sheet.png
tools/video/make.sh drops/NN-<name>                         # video.mp4, before-after.gif, compare.png
```
Look at the review sheet before posting. Every time.

## 5. Post (5 min) — `drops/NN-<name>/post.md`
- Main post: hook + "Skill Drop #N" + video. **No link in the main post.**
- Reply 1: install command + repo link.
- Reply 2: the rules list (bookmark bait).
- Reply 3: "Reply with a screenshot and I'll roast it."

## 6. Roast replies (rest of the day)
For each screenshot: ask Claude to review it with the skill, put the top 3 fixes in a `roast.js`, then
`tools/roast/make-card.sh roast.js card.png` and reply with the card. Quote-post the best ones later.

## Rules for the account
- Everything stays free. Never gate anything behind stars, likes, follows or reposts.
- Credit people whose apps you roast (with permission), and be kind — roast the UI, not the person.
