---
name: "onboarding-that-sticks"
description: "Use when designing, building, or reviewing app onboarding, first-run experience, sign-up flow, permission prompts, or empty states (iOS/SwiftUI, React Native, web) so new users reach their first win instead of bouncing."
---

# Onboarding That Sticks

The idea behind every rule: **people don't quit onboarding because it's long. They quit because nothing has happened yet.** Every screen before the first win is a cost. Every screen that moves them toward it, or makes it fit them better, is an investment. Good onboarding gets the user to one small, real success (a lesson done, a photo edited, a task tracked) as fast as possible, then asks for what it needs: an account, permissions, money.

Apply these rules when you build a new onboarding flow and when you review an existing one. Each rule has a **Cheap** and a **Premium** example. Build the Premium version.

## The 12 rules

### 1. Let them try before they sign up
- **Cheap:** The first screen is a sign-up wall: Email, Google, Facebook, Apple, "Already have an account? Log in".
- **Premium:** The first screen shows the product working (a live sample, a real result) with one CTA that starts it: "Try your first lesson". "I already have an account" is a quiet secondary link.
- Ask for an account only when there's something to save (see rule 11).

### 2. Lead with the outcome in their words
- **Cheap:** "Welcome to Parla! The #1 app to learn languages fast 🚀🔥"
- **Premium:** "Speak Italian in 10 minutes a day." plus a line that removes the main fear: "Your first lesson takes 60 seconds. No account needed."

### 3. No feature carousels
- **Cheap:** 4–5 swipeable slides ("Track your progress! 📊", "Join the community! 👥") with page dots and Skip / Next.
- **Premium:** Delete them. Show each feature at the moment it's useful. If you must explain something up front, do it with the product, not a slide about the product.

### 4. One question per screen, and say why you're asking
- **Cheap:** One long form: name, email, password, birthday, gender, phone, country, "How did you hear about us?".
- **Premium:** One question per screen with big tappable answers and a one-line reason: "What's bringing you to Italian? — We'll pick your first lessons around it."
- Only ask what changes the experience. If an answer doesn't change anything, don't ask it.

### 5. Show progress, and always offer Back and Skip
- **Cheap:** No idea how many steps are left; no back button; no way past optional steps.
- **Premium:** A slim segmented progress bar, a back chevron, and "Skip" on every optional step. Keep the whole flow to 3–5 steps before the first win.

### 6. Smart defaults, pre-selected
- **Cheap:** Every option starts empty, so the user has to think before they can continue.
- **Premium:** Pre-select the option most people pick and label it ("Recommended"). Continue is enabled from the start.

### 7. Reflect their answers back
- **Cheap:** Answers disappear into a database; nothing on screen changes.
- **Premium:** Turn the answers into a concrete promise: "Travel, 10 min a day: you'll order food and ask for directions in about 3 weeks." This is the moment they believe the app is for them.

### 8. Ask for permissions in context, with a pre-prompt
- **Cheap:** The system notification alert fires on launch, over a carousel, with no reason. A "Don't Allow" here is permanent.
- **Premium:** A custom pre-prompt first: a preview of the actual notification ("Your 10-minute lesson is ready. Today: ordering coffee"), the time it'll arrive, "One reminder a day. Change or turn it off anytime." Buttons: "Turn on reminders" (shows the system alert) and "Not now" (asks again later, never nags).
- Ask for each permission only right before the feature that needs it.

### 9. First win in under a minute
- **Cheap:** Onboarding ends on an empty dashboard: "No courses yet. Tap + to start."
- **Premium:** Onboarding ends inside the product doing the core action: the first exercise, the first edit, the first task, pre-filled from their answers.

### 10. No coach-mark tours
- **Cheap:** A dark overlay with arrows and "Tap here to add a course! (1/7) — Got it".
- **Premium:** Teach by doing: the first real action is the tutorial. Use one inline hint at most, at the moment it's needed.

### 11. Celebrate the win, then ask for the account
- **Cheap:** "Verify your email" with a 6-digit code before they've done anything.
- **Premium:** A success screen that names what they did ("You learned 5 words", the words themselves, "Day 1"), then "Save your progress" with Sign in with Apple, email as the second option, and "Maybe later".
- People sign up to protect something they already have.

### 12. Set up the next visit
- **Cheap:** The flow ends; nothing tells them when or why to come back.
- **Premium:** End with a clear next step: "Come back tomorrow at 7:30 PM to keep your streak," tied to the reminder they chose.

## Review checklist

For each onboarding screen, check:
- [ ] The first screen shows the product, not a sign-up wall
- [ ] The headline is an outcome in the user's words
- [ ] No feature carousel
- [ ] One question per screen, each with a reason, each one used
- [ ] Progress bar, Back, and Skip on optional steps; 3–5 steps max
- [ ] Recommended defaults pre-selected
- [ ] Answers reflected back as a concrete promise
- [ ] Permissions asked in context with a pre-prompt, never on launch
- [ ] Onboarding ends in the core action, not an empty state
- [ ] No coach-mark tour
- [ ] Account asked for after the first win, Sign in with Apple first, "Maybe later" allowed
- [ ] A clear reason and time to come back

## Output format when reviewing

Walk the flow screen by screen. For each finding give the rule number and name, what's wrong (the Cheap pattern you see), and the concrete Premium fix — with code when the stack is known (SwiftUI by default for iOS). Count the screens before the first win and say how many you'd cut. Finish with the 3 highest-impact fixes. Time-to-first-win (rules 1, 3, 9) comes first: it decides day-1 retention.
