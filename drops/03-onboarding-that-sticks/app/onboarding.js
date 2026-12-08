// Parla — a language app's onboarding, built twice from the same brief.
// cheap = no skill (common first-run mistakes). pro = built with onboarding-that-sticks.
(function () {
  const P = {
    x: '<path d="M6 6l12 12M18 6 6 18"/>', check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>', back: '<path d="m15 6-6 6 6 6"/>', chev: '<path d="m8 10 4 4 4-4"/>',
    plane: '<path d="M10.5 13.5 4 11l1.5-1.5 7 .5 4-4a2.1 2.1 0 0 1 3 3l-4 4 .5 7L14.5 21.5 12 15"/><path d="m6 18 2.5-2.5"/>',
    heart: '<path d="M12 20s-7.5-4.5-7.5-10A4.3 4.3 0 0 1 12 7.2 4.3 4.3 0 0 1 19.5 10c0 5.5-7.5 10-7.5 10z"/>',
    brief: '<rect x="3.5" y="7" width="17" height="12.5" rx="2.5"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3.5 12.5h17"/>',
    sparkle: '<path d="M12 3c.8 4.2 2.8 6.2 7 7-4.2.8-6.2 2.8-7 7-.8-4.2-2.8-6.2-7-7 4.2-.8 6.2-2.8 7-7z"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
    play: '<path d="M8 5.5v13l11-6.5z" fill="currentColor"/>', flame: '<path d="M12 21c-3.9 0-6.5-2.6-6.5-6 0-4.2 3.6-6 4.2-10 2.6 1.6 4.3 4 4.6 6.4.8-.7 1.3-1.8 1.4-3 1.8 1.6 2.8 4 2.8 6.6 0 3.4-2.6 6-6.5 6z"/>',
    map: '<path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6z"/><path d="M9 4v14M15 6v14"/>', mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4.5 7 7.5 6 7.5-6"/>',
    speaker: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  };
  const I = (n, s = '') => `<svg class="ico" viewBox="0 0 24 24" style="${s}">${P[n]}</svg>`;
  const apple = (c = '#fff', s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><path fill="${c}" d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.3-.9-1.7 0-3.3 1-4.2 2.5-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.8-1.1-2.8-4zM13.9 4.9c.7-.9 1.2-2.1 1.1-3.3-1 0-2.3.7-3 1.6-.7.8-1.3 2-1.1 3.2 1.1.1 2.3-.6 3-1.5z"/></svg>`;

  const statusBar = (c = '#1B1619') => `<div class="sb" style="color:${c}"><span>9:41</span><span class="ic">
    <svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" fill="${c}"/><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="${c}"/><rect x="10" y="3" width="3" height="9" rx="1" fill="${c}"/><rect x="15" y="0" width="3" height="12" rx="1" fill="${c}"/></svg>
    <svg width="16" height="12" viewBox="0 0 16 12"><path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0z" fill="${c}"/><path d="M3.6 7a6.2 6.2 0 0 1 8.8 0l-1.3 1.3a4.4 4.4 0 0 0-6.2 0z" fill="${c}"/><path d="M1.4 4.8a9.4 9.4 0 0 1 13.2 0l-1.3 1.3a7.6 7.6 0 0 0-10.6 0z" fill="${c}"/></svg>
    <svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="${c}" opacity=".4"/><rect x="2" y="2" width="20" height="9" rx="2" fill="${c}"/></svg></span></div>`;
  const home = (c = '#1B1619') => `<div class="home-ind" style="background:${c}"></div>`;
  const wave = (n, h = 22, c = '') => `<div class="wave" style="${c}">${Array.from({ length: n }, (_, i) => `<i style="height:${Math.round(h * (0.3 + 0.7 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * .45))))}px"></i>`).join('')}</div>`;

  // ================= PREMIUM =================
  const nav = (step, total = 5, skip = true) => `<div class="nav"><div class="bk">${I('back', 'width:18px;height:18px')}</div>
    <div class="prog">${Array.from({ length: total }, (_, i) => `<i class="${i < step ? 'on' : ''}"></i>`).join('')}</div>
    <div class="skip" style="${skip ? '' : 'visibility:hidden'}">Skip</div></div>`;
  const bottom = (inner) => `<div style="position:absolute;left:22px;right:22px;bottom:38px">${inner}</div>`;

  const phraseCard = `<div style="position:relative;height:370px;border-radius:30px;overflow:hidden;background:linear-gradient(160deg,#FFE3EB 0%,#FBD0DE 45%,#F6B9CD 100%)">
    <svg viewBox="0 0 346 330" style="position:absolute;inset:0;width:100%;height:100%"><circle cx="300" cy="40" r="90" fill="#fff" opacity=".35"/><circle cx="30" cy="310" r="120" fill="#fff" opacity=".22"/></svg>
    <div style="position:absolute;left:22px;top:22px" class="chip">🇮🇹&nbsp; Lesson 1 · Café</div>
    <div style="position:absolute;left:22px;right:22px;top:104px;background:#fff;border-radius:24px 24px 24px 8px;padding:20px 20px 18px;box-shadow:0 18px 40px -14px rgba(158,31,76,.35)">
      <div style="font-size:38px;font-weight:750;letter-spacing:-1.2px;color:var(--ink)">Buongiorno!</div>
      <div style="font-size:14px;color:var(--ink3);margin-top:4px;letter-spacing:.3px">bwon · JOR · no &nbsp;—&nbsp; good morning</div>
      <div style="display:flex;align-items:center;gap:14px;margin-top:16px">
        <div style="width:46px;height:46px;border-radius:23px;background:var(--accent);color:#fff;display:grid;place-items:center;box-shadow:0 6px 16px rgba(214,51,108,.35)">${I('play', 'width:18px;height:18px;stroke:none;margin-left:2px')}</div>
        ${wave(30, 26, 'color:var(--accent);opacity:.75')}</div></div>
    <div style="position:absolute;right:22px;bottom:22px;background:var(--ink);color:#fff;border-radius:22px 22px 8px 22px;padding:12px 16px;font-size:16px;font-weight:600">Un caffè, per favore ☕</div>
  </div>`;

  const proWelcome = `<div class="scr op">${statusBar()}
    <div class="pad" style="display:flex;align-items:center;justify-content:space-between;height:44px">
      <div style="font-size:22px;font-weight:800;letter-spacing:-.8px">parla<span style="color:var(--accent)">.</span></div>
      <div style="font-size:15px;font-weight:600;color:var(--ink2)">Sign in</div></div>
    <div class="pad" style="margin-top:14px">${phraseCard}</div>
    <div class="pad" style="margin-top:30px"><h1 style="font-size:32px">Speak Italian in<br>10 minutes a day.</h1>
      <div class="muted">Your first lesson takes 60 seconds.<br>No account needed.</div></div>
    ${bottom(`<div class="btn acc">Try your first lesson</div><div class="link">I already have an account</div>`)}${home()}</div>`;

  const opt = (ic, nm, sm, on, badge = '') => `<div class="opt ${on ? 'on' : ''}">${badge ? `<div class="badge">${badge}</div>` : ''}<div class="tile">${I(ic)}</div>
    <div><div class="nm">${nm}</div><div class="sm">${sm}</div></div><div class="rd">${on ? I('check') : ''}</div></div>`;

  const proWhy = `<div class="scr op">${statusBar()}${nav(1)}
    <div class="pad" style="margin-top:22px"><div class="eyebrow">STEP 1 OF 5</div><h1>What's bringing you<br>to Italian?</h1>
      <div class="muted">We'll pick your first lessons around it.</div></div>
    <div class="pad" style="margin-top:26px;display:flex;flex-direction:column;gap:12px">
      ${opt('plane', 'Travel', 'Order, ask, get around', true)}${opt('heart', 'Family & partner', 'Talk with people you love', false)}
      ${opt('brief', 'Work', 'Meetings, calls and email', false)}${opt('sparkle', 'Just curious', 'A little bit every day', false)}</div>
    ${bottom(`<div class="btn">Continue</div>`)}${home()}</div>`;

  const goal = (min, nm, sm, on, badge) => `<div class="opt ${on ? 'on' : ''}" style="height:68px">${badge ? `<div class="badge">${badge}</div>` : ''}
    <div style="width:56px"><div style="font-size:22px;font-weight:750;letter-spacing:-.6px;${on ? 'color:var(--accent)' : ''}">${min}</div><div class="sm" style="margin:0">min/day</div></div>
    <div><div class="nm">${nm}</div><div class="sm">${sm}</div></div><div class="rd">${on ? I('check') : ''}</div></div>`;
  const proGoal = `<div class="scr op">${statusBar()}${nav(2)}
    <div class="pad" style="margin-top:22px"><div class="eyebrow">STEP 2 OF 5</div><h1>Pick a daily goal.</h1>
      <div class="muted">You can change it anytime.</div></div>
    <div class="pad" style="margin-top:24px;display:flex;flex-direction:column;gap:12px">
      ${goal(5, 'Casual', '≈ 40 new words a month', false)}${goal(10, 'Regular', '≈ 80 new words a month', true, 'Recommended')}
      ${goal(15, 'Serious', '≈ 120 new words a month', false)}</div>
    <div class="pad" style="margin-top:20px"><div style="display:flex;gap:14px;padding:16px;border-radius:18px;background:var(--accent-soft);color:var(--accent-ink)">
      ${I('map', 'margin-top:1px')}<div style="font-size:14.5px;line-height:1.45"><b style="font-weight:700">Travel, 10 min a day.</b> You'll order food and ask for directions in about 3 weeks.</div></div></div>
    ${bottom(`<div class="btn">Continue</div>`)}${home()}</div>`;

  const notif = (o, s, y, body) => `<div style="position:absolute;left:${22 + s}px;right:${22 + s}px;top:${y}px;opacity:${o};background:rgba(255,255,255,.92);backdrop-filter:blur(10px);border-radius:20px;padding:13px 14px;display:flex;gap:12px;box-shadow:0 12px 30px -10px rgba(120,20,60,.3)">
    <div style="width:38px;height:38px;border-radius:10px;background:var(--accent);color:#fff;display:grid;place-items:center;font-weight:800;font-size:19px;flex:none">p</div>
    <div style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between;font-size:13px"><b style="font-weight:650">Parla</b><span style="color:var(--ink3)">7:30 PM</span></div>
      <div style="font-size:14px;line-height:1.35;margin-top:1px">${body}</div></div></div>`;
  const proNotify = `<div class="scr op">${statusBar()}${nav(3)}
    <div class="pad" style="margin-top:16px"><div style="position:relative;height:270px;border-radius:30px;overflow:hidden;background:linear-gradient(170deg,#3A1E2B 0%,#7B2A4C 55%,#D6336C 120%)">
      <div style="position:absolute;left:0;right:0;top:26px;text-align:center;color:#fff"><div style="font-size:14px;opacity:.75;font-weight:600">Tuesday, December 9</div>
        <div style="font-size:64px;font-weight:300;letter-spacing:-2px;line-height:1.05">7:30</div></div>
      ${notif(.55, 14, 178, '')}${notif(1, 0, 150, 'Your 10-minute lesson is ready. Today: ordering coffee ☕')}</div></div>
    <div class="pad" style="margin-top:26px"><div class="eyebrow">STEP 3 OF 5</div><h1>Want a nudge at<br>your usual time?</h1>
      <div class="muted">One reminder a day. Change it or turn it off anytime.</div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-top:20px;height:56px;padding:0 16px;border-radius:16px;background:#fff;box-shadow:0 0 0 1px var(--line)">
        <div style="display:flex;gap:10px;align-items:center;font-size:15.5px;font-weight:550">${I('clock', 'color:var(--ink3)')}Remind me at</div>
        <div style="display:flex;align-items:center;gap:4px;font-size:15.5px;font-weight:650;color:var(--accent)">7:30 PM ${I('chev', 'width:16px;height:16px')}</div></div></div>
    ${bottom(`<div class="btn acc">Turn on reminders</div><div class="link">Not now</div>`)}${home()}</div>`;

  const proLesson = `<div class="scr op" style="background:#fff">${statusBar()}
    <div class="nav"><div style="color:var(--ink3)">${I('x', 'width:22px;height:22px')}</div><div class="prog"><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i></i></div>
      <div style="font-size:14px;font-weight:650;color:var(--ink3)">3/5</div></div>
    <div class="pad" style="margin-top:28px"><div class="eyebrow">NEW WORD</div><h1 style="font-size:28px">How do you say<br>“Good morning”?</h1></div>
    <div class="pad" style="margin-top:24px;display:flex;align-items:center;gap:14px">
      <div style="width:56px;height:56px;border-radius:18px;background:var(--accent-soft);color:var(--accent);display:grid;place-items:center">${I('speaker', 'width:24px;height:24px')}</div>
      <div class="card" style="padding:14px 18px;border-radius:18px 18px 18px 6px;font-size:16px;color:var(--ink2)">Tap to hear it first</div></div>
    <div class="pad" style="margin-top:28px;display:grid;grid-template-columns:1fr 1fr;gap:12px">
      <div class="ans">Buonasera</div><div class="ans on">Buongiorno</div><div class="ans">Arrivederci</div><div class="ans">Grazie</div></div>
    <div style="position:absolute;left:0;right:0;bottom:0;height:226px;background:var(--accent-soft);border-radius:28px 28px 0 0;padding:24px 22px 0">
      <div style="display:flex;gap:12px;align-items:center"><div style="width:34px;height:34px;border-radius:17px;background:var(--accent);color:#fff;display:grid;place-items:center">${I('check', 'width:18px;height:18px;stroke-width:3')}</div>
        <div style="font-size:21px;font-weight:750;color:var(--accent-ink);letter-spacing:-.4px">Perfetto!</div></div>
      <div style="font-size:15px;line-height:1.45;color:var(--accent-ink);margin-top:10px;opacity:.85"><b>Buongiorno</b> = good morning. Use it until about noon.</div>
      <div class="btn acc" style="margin-top:18px">Continue</div></div>${home()}</div>`;

  const conf = (() => { let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; const cols = ['#D6336C', '#F6B9CD', '#FFC56B', '#8FB4FF', '#1B1619'];
    return Array.from({ length: 40 }, () => { let x = Math.round(r() * 370), y = Math.round(58 + r() * 150); if (x > 110 && x < 270) return ''; const w = 5 + Math.round(r() * 6), rot = Math.round(r() * 180);
      return `<i style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${Math.round(w * 1.8)}px;border-radius:2px;background:${cols[Math.floor(r() * cols.length)]};transform:rotate(${rot}deg);opacity:${(.55 + r() * .45).toFixed(2)}"></i>`; }).join(''); })();
  const proWin = `<div class="scr op">${statusBar()}<div style="position:absolute;inset:0;pointer-events:none">${conf}</div>
    <div class="pad" style="margin-top:62px;text-align:center;position:relative">
      <div style="width:104px;height:104px;margin:0 auto;border-radius:52px;background:var(--accent);color:#fff;display:grid;place-items:center;box-shadow:0 0 0 10px var(--accent-soft),0 16px 30px rgba(214,51,108,.3)">
        <div style="font-size:44px;font-weight:800;letter-spacing:-1.5px">5</div></div>
      <h1 style="margin-top:26px">You learned 5 words.</h1><div class="muted" style="margin-top:6px">Lesson 1 of Travel Italian · 58 seconds</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:18px">
        <span class="chip">Buongiorno</span><span class="chip">Grazie</span><span class="chip">Per favore</span><span class="chip">Un caffè</span><span class="chip">Il conto</span></div></div>
    <div class="pad" style="margin-top:22px"><div class="card" style="display:flex;align-items:center;gap:14px;padding:14px 16px">
      <div style="width:42px;height:42px;border-radius:12px;background:#FFF1DC;color:#E8890C;display:grid;place-items:center">${I('flame')}</div>
      <div style="font-size:14px;line-height:1.4;color:var(--ink2)"><b style="color:var(--ink);font-weight:650">Day 1 streak.</b> See you tomorrow at 7:30 PM for lesson 2.</div></div></div>
    ${bottom(`<div style="text-align:center;font-size:13px;font-weight:650;color:var(--ink3);letter-spacing:.3px;margin-bottom:12px">SAVE YOUR PROGRESS</div>
      <div class="btn">${apple('#fff')}Continue with Apple</div><div class="btn out" style="margin-top:10px">${I('mail', 'width:19px;height:19px')}Continue with email</div>
      <div class="link" style="margin-top:14px">Maybe later</div>`)}${home()}</div>`;

  // ================= CHEAP =================
  const cWelcome = `<div class="scr oc">${statusBar('#111')}
    <div class="pad" style="margin-top:70px"><div class="emo">🌍</div><h1>Welcome to Parla! 👋</h1>
      <div class="sub">The #1 app to learn languages fast 🚀🔥<br>Join 10M+ learners today!</div></div>
    <div class="pad" style="position:absolute;left:0;right:0;bottom:60px">
      <div class="b pri">Sign up with Email</div>
      <div class="b g"><b style="color:#4285F4;font-size:18px">G</b> Continue with Google</div>
      <div class="b fb"><b style="font-size:18px">f</b> Continue with Facebook</div>
      <div class="b ap">${apple('#fff', 16)} Continue with Apple</div>
      <div style="text-align:center;font-size:13px;color:#999;margin-top:16px">Already have an account? <b style="color:#4f46e5">Log in</b></div>
      <div style="text-align:center;font-size:9px;color:#bbb;margin-top:10px">By signing up you agree to our Terms of Service and Privacy Policy</div></div>${home()}</div>`;

  const field = (l, v, dd) => `<div class="lbl">${l}</div><div class="in"><span>${v}</span>${dd ? '<span>▾</span>' : ''}</div>`;
  const cForm = `<div class="scr oc" style="background:#fff">${statusBar('#111')}
    <div class="pad"><div style="font-size:24px;font-weight:800;color:#1e1b4b;margin-top:8px">Create your profile</div>
      <div style="font-size:13px;color:#999;margin-top:2px">Please fill in all fields *</div>
      <div style="display:flex;gap:10px"><div style="flex:1">${field('First name *', 'John')}</div><div style="flex:1">${field('Last name *', 'Doe')}</div></div>
      ${field('Email *', 'example@email.com')}${field('Password *', '••••••••')}
      <div style="display:flex;gap:10px"><div style="flex:1">${field('Date of birth *', 'MM/DD/YYYY')}</div><div style="flex:1">${field('Gender *', 'Select', 1)}</div></div>
      ${field('Phone number *', '+1 (555) 000-0000')}${field('Country *', 'Select country', 1)}${field('Native language *', 'Select', 1)}${field('How did you hear about us? *', 'Select an option', 1)}
      <div style="font-size:11px;color:#777;margin-top:12px;display:flex;gap:6px;align-items:center"><span style="width:14px;height:14px;border:1px solid #bbb;border-radius:3px;display:inline-block"></span>I agree to the Terms & Privacy Policy *</div>
      <div style="font-size:11px;color:#777;margin-top:6px;display:flex;gap:6px;align-items:center"><span style="width:14px;height:14px;background:#4f46e5;border-radius:3px;display:inline-block"></span>Send me news, offers and updates</div>
      <div class="b pri" style="margin-top:16px">Next</div></div>${home()}</div>`;

  const slide = (emo, t, s, on) => `<div class="pad" style="margin-top:96px">
      <div style="width:240px;height:240px;margin:0 auto;border-radius:120px;background:linear-gradient(135deg,#c7d2fe,#fbcfe8);display:grid;place-items:center"><div class="emo" style="font-size:110px">${emo}</div></div>
      <h1 style="margin-top:44px">${t}</h1><div class="sub">${s}</div></div>
    <div style="position:absolute;left:0;right:0;bottom:130px" class="dots">${[0, 1, 2, 3, 4].map(i => `<i class="${i === on ? 'on' : ''}"></i>`).join('')}</div>
    <div class="pad" style="position:absolute;left:0;right:0;bottom:50px;display:flex;justify-content:space-between;align-items:center">
      <div style="color:#999;font-weight:600">Skip</div><div class="b pri" style="margin:0;padding:0 30px">Next →</div></div>`;
  const cCarousel = `<div class="scr oc">${statusBar('#111')}${slide('📊', 'Track your progress!', 'See your stats, streaks, achievements,<br>leaderboards and much more!!', 1)}${home()}</div>`;

  const cNotify = `<div class="scr oc">${statusBar('#111')}${slide('🏆', 'Compete with friends!', 'Join leagues, earn XP and climb<br>the leaderboard every week!', 2)}
    <div class="dim"><div class="alert"><div class="bd"><div>“Parla” Would Like to Send You Notifications</div>
      <div>Notifications may include alerts, sounds, and icon badges. These can be configured in Settings.</div></div>
      <div class="ac"><div>Don’t Allow</div><div>Allow</div></div></div></div>${home()}</div>`;

  const cEmpty = `<div class="scr oc" style="background:#f6f6fb">${statusBar('#111')}
    <div class="pad"><div style="font-size:28px;font-weight:800;color:#1e1b4b;margin-top:10px">Hi, John! 👋</div>
      <div style="display:flex;gap:10px;margin-top:14px">${['🔥 0', '💎 0', '⭐ 0 XP'].map(x => `<div style="flex:1;background:#fff;border-radius:12px;padding:12px;font-weight:700;font-size:14px;text-align:center;box-shadow:0 1px 3px rgba(0,0,0,.08)">${x}</div>`).join('')}</div>
      <div style="margin-top:20px;background:#fff;border-radius:16px;padding:40px 20px;text-align:center;box-shadow:0 1px 3px rgba(0,0,0,.08)">
        <div style="font-size:48px">📚</div><div style="font-weight:700;margin-top:8px">No courses yet</div><div style="color:#999;font-size:13px;margin-top:4px">Tap the + button to add your first course</div></div></div>
    <div style="position:absolute;left:0;right:0;bottom:0;height:84px;background:#fff;border-top:1px solid #eee;display:flex;justify-content:space-around;padding-top:12px;font-size:22px">
      <span>🏠</span><span>📖</span><span style="width:52px;height:52px;margin-top:-26px;border-radius:26px;background:#4f46e5;color:#fff;display:grid;place-items:center;font-size:30px">+</span><span>🏆</span><span>👤</span></div>
    <div style="position:absolute;inset:0;z-index:40;background:radial-gradient(circle at 195px 784px, transparent 38px, rgba(0,0,0,.72) 40px)"></div>
    <div style="position:absolute;z-index:41;left:50px;right:50px;bottom:150px;background:#fff;border-radius:14px;padding:16px;text-align:center">
      <div style="font-weight:800">Tap here to add a course! 👇</div><div style="font-size:12px;color:#999;margin-top:4px">Tip 1 of 7</div>
      <div style="display:flex;justify-content:space-between;margin-top:12px;font-size:14px;font-weight:700"><span style="color:#999">Skip tour</span><span style="color:#4f46e5">Got it!</span></div></div>
    ${home('#fff')}</div>`;

  const cVerify = `<div class="scr oc" style="background:#fff">${statusBar('#111')}
    <div class="pad"><div style="font-size:24px;margin-top:10px">←</div>
      <div class="emo" style="font-size:72px;margin-top:40px">📧</div><h1>Verify your email</h1>
      <div class="sub">We sent a 6-digit code to j***@email.com.<br>Enter it below to continue.</div>
      <div class="code"><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <div style="text-align:center;font-size:13px;color:#bbb;margin-top:20px">Resend code in 0:59</div>
      <div style="text-align:center;font-size:12px;color:#999;margin-top:8px">Didn't get it? Check your spam folder.</div>
      <div class="b pri" style="margin-top:40px;opacity:.45">Verify</div></div>${home()}</div>`;

  window.PARLA = {
    cheap: [cWelcome, cForm, cCarousel, cNotify, cEmpty, cVerify],
    pro: [proWelcome, proWhy, proGoal, proNotify, proLesson, proWin],
    meta: [
      { name: 'Welcome', rule: 'Let them try before they sign up.' },
      { name: 'About you', rule: 'One question per screen. Say why.' },
      { name: 'Daily goal', rule: 'Pre-select a default. Reflect it back.' },
      { name: 'Reminders', rule: 'Ask for permissions in context.' },
      { name: 'First lesson', rule: 'First win in under a minute. No tours.' },
      { name: 'Account', rule: 'Ask for the account after the win.' },
    ],
  };
})();
