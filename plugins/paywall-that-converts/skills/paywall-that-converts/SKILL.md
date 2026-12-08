---
name: "paywall-that-converts"
description: "Use when designing, building, or reviewing a paywall, subscription screen, trial offer, upgrade flow, or cancellation flow (iOS/SwiftUI, React Native, web) so it converts through clarity and trust instead of tricks."
---

# Paywall That Converts

The idea behind every rule: **people don't refuse to pay — they refuse to pay when they're unsure.** Unsure what they get, what it costs, when they'll be charged, or whether they can leave. A paywall that converts removes every one of those doubts on one screen. Dark patterns can lift one week's numbers and then cost you refunds, 1-star reviews, chargebacks, and App Review rejections.

Apply these rules when you build a new paywall and when you review an existing one. Each rule has a **Cheap** and a **Premium** example. Build the Premium version.

## The 12 rules

### 1. Lead with the outcome, not the feature list
- **Cheap:** "Go Premium 👑" over twelve emoji bullets: "✨ Unlimited filters", "🚀 Faster exports", "💎 Premium badge"…
- **Premium:** One headline about what the user gets ("Edit like a pro, in one tap"), a visual of the result, and 3–4 short benefits with consistent icons.
- Benefits answer "what changes for me?" Features answer "what did you build?" Keep the list short enough to read in one glance.

### 2. Show the real price, per its real period
- **Cheap:** "Only $1.15/week!" in huge type, with the actual "$59.99 billed yearly" in 9pt gray underneath. Or no price at all until the system sheet.
- **Premium:** Each plan card shows its billed price and period first ("$59.99 / year"), with the monthly equivalent as secondary text ("$5.00/mo").
- The billed amount must be the most prominent price. Apple's guideline 3.1.2 requires that subscription terms are clear before purchase.

### 3. Make plan choice obvious and honest
- **Cheap:** Three nearly identical cards, the most expensive pre-selected, and a "SAVE 80%" badge computed against an inflated weekly price.
- **Premium:** Two or three clearly different cards, the best value pre-selected with a clear selected state (border + check), and a savings badge computed against the monthly plan: "Save 50%" only if 12 × monthly vs yearly is really 50%.

### 4. Explain the trial with a timeline
- **Cheap:** "Start free trial" — with no mention of when billing starts.
- **Premium:** A 3-step timeline: **Today** — full access unlocked. **Day 5** — we'll remind you before your trial ends. **Day 7** — you're charged $59.99, cancel anytime before.
- If you send the reminder, say so. It's the single strongest trust signal on a paywall.

### 5. Restate the price under the button
- **Cheap:** A big "Continue" button and nothing under it.
- **Premium:** "Start 7-day free trial" button, then directly under it: *"Free for 7 days, then $59.99/year. Cancel anytime in Settings."*
- The line updates when the selected plan changes.

### 6. Button copy says exactly what happens
- **Cheap:** "Continue", "Unlock", "Let's go 🚀".
- **Premium:** "Start 7-day free trial" (trial plan) or "Subscribe for $9.99/month" (no trial). Verb + object + price/period.

### 7. Always show a close button, from the first frame
- **Cheap:** No ✕, or a faint ✕ that fades in after 5 seconds, or a hidden "maybe later" link.
- **Premium:** A visible ✕ in a 44pt tap target, top corner, from the start. If the paywall is skippable, also offer a clear "Not now".
- Trapped users don't convert later; they uninstall.

### 8. Footer: Restore · Terms · Privacy
- **Cheap:** Missing "Restore purchases" (App Review rejection risk) and no legal links.
- **Premium:** A small footer row: **Restore purchases · Terms · Privacy**, readable size, real links.

### 9. Social proof must be real
- **Cheap:** Fake countdown timers ("Offer ends in 04:59"), "🔥 2,391 people bought today", made-up testimonials.
- **Premium:** Real rating and count ("4.8 ★ · 12,400 ratings") or one real review with a name. No fake urgency, ever.

### 10. Show progress while purchasing, then confirm what unlocked
- **Cheap:** A spinner over a dimmed paywall, then the paywall just disappears.
- **Premium:** Inline status on the button ("Confirming with the App Store…"), then a success screen: "You're Pro", what's unlocked now, and when the trial ends ("Your trial ends Dec 15. We'll remind you on Dec 13."), with one button to start using it.

### 11. Failures are specific and recoverable
- **Cheap:** "Purchase failed." with an OK button that closes the paywall.
- **Premium:** Keep the user on the paywall with their plan still selected, explain what happened ("Payment didn't go through — your card wasn't charged"), and offer **Try again** and **Restore purchases**.
- Distinguish user cancellation (silent, no error) from real failures.

### 12. Cancelling is as easy as subscribing — no confirmshaming
- **Cheap:** Cancel hidden behind three screens, then "Are you sure? 😢" with buttons "Keep my perks" and "No, I want to lose everything".
- **Premium:** A clear "Manage subscription" screen: plan, renewal date, price, and a plain **Cancel subscription** button. Optionally offer one alternative (pause, switch to monthly) once, with neutral copy.
- Easy exits make people comfortable entering. Many regions now require it.

## Review checklist

For each paywall, upgrade, and subscription-management screen, check:
- [ ] Outcome-first headline, 3–4 benefits, one consistent icon style
- [ ] Billed price and period are the most prominent price on each plan
- [ ] Best value pre-selected, clear selected state, honest savings math
- [ ] Trial timeline (today / reminder / billing day) when there's a trial
- [ ] Price + "cancel anytime" restated directly under the CTA
- [ ] CTA is verb + object + price or trial length
- [ ] Close button visible from the first frame, 44pt target
- [ ] Restore purchases, Terms, Privacy in the footer
- [ ] No fake timers, fake counts, or fake reviews
- [ ] Purchase shows status text, then a success screen with trial end date
- [ ] Purchase errors keep the selection and offer Try again + Restore
- [ ] Cancel flow is one clear path with neutral copy

## Output format when reviewing

Group findings by screen. For each finding give the rule number and name, what's wrong (the Cheap pattern you see), and the concrete Premium fix — with code when the stack is known (SwiftUI + StoreKit 2 by default for iOS). Finish with the 3 highest-impact fixes. Price clarity (rules 2, 4, 5) and trust (7, 8, 12) come first: they affect conversion, refunds, and App Review.
