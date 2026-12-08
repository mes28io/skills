// Lumen — a photo editor's paywall moments, built twice from the same brief.
// cheap = no skill (common dark patterns). pro = built with paywall-that-converts.
(function () {
  const P = {
    x: '<path d="M6 6l12 12M18 6 6 18"/>', check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    wand: '<path d="m4 20 11-11M14 4v3M12.5 5.5h3M19 9v3M17.5 10.5h3M18 3l.01"/><path d="m15 9-1.5-1.5"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>', cloud: '<path d="M7 18a4 4 0 0 1-.6-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>', card: '<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5h.01"/>', back: '<path d="m15 6-6 6 6 6"/>', chev: '<path d="m9 6 6 6-6 6"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6"/>', pause: '<path d="M9 6v12M15 6v12"/>', swap: '<path d="M7 7h11l-3-3M17 17H6l3 3"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z"/>', calendar: '<rect x="4" y="5" width="16" height="16" rx="2.5"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    sparkle: '<path d="M12 3c.8 4.2 2.8 6.2 7 7-4.2.8-6.2 2.8-7 7-.8-4.2-2.8-6.2-7-7 4.2-.8 6.2-2.8 7-7z"/>',
  };
  const I = (n, s = '') => `<svg class="ico" viewBox="0 0 24 24" style="${s}">${P[n]}</svg>`;

  const statusBar = (c = '#0F1222') => `<div class="sb" style="color:${c}"><span>9:41</span><span class="ic">
    <svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" fill="${c}"/><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="${c}"/><rect x="10" y="3" width="3" height="9" rx="1" fill="${c}"/><rect x="15" y="0" width="3" height="12" rx="1" fill="${c}"/></svg>
    <svg width="16" height="12" viewBox="0 0 16 12"><path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0z" fill="${c}"/><path d="M3.6 7a6.2 6.2 0 0 1 8.8 0l-1.3 1.3a4.4 4.4 0 0 0-6.2 0z" fill="${c}"/><path d="M1.4 4.8a9.4 9.4 0 0 1 13.2 0l-1.3 1.3a7.6 7.6 0 0 0-10.6 0z" fill="${c}"/></svg>
    <svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="${c}" opacity=".4"/><rect x="2" y="2" width="20" height="9" rx="2" fill="${c}"/></svg></span></div>`;
  const home = (c = '#0F1222') => `<div class="home-ind" style="background:${c}"></div>`;

  // ---- a landscape "photo", vivid or flat, with unique gradient ids ----
  let uid = 0;
  const photo = (w, h, style = '') => { const u = ++uid; return `<svg viewBox="0 0 390 300" preserveAspectRatio="xMidYMid slice" style="display:block;width:${w}px;height:${h}px;${style}">
    <defs><linearGradient id="sky${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B2A7A"/><stop offset=".45" stop-color="#E8577A"/><stop offset=".75" stop-color="#FFA86B"/><stop offset="1" stop-color="#FFD59A"/></linearGradient>
      <radialGradient id="sun${u}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF4D6"/><stop offset=".45" stop-color="#FFE0A1" stop-opacity=".9"/><stop offset="1" stop-color="#FFB36B" stop-opacity="0"/></radialGradient>
      <linearGradient id="lake${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F59A86"/><stop offset="1" stop-color="#3A2F7A"/></linearGradient></defs>
    <rect width="390" height="300" fill="url(#sky${u})"/>
    <circle cx="232" cy="168" r="92" fill="url(#sun${u})"/><circle cx="232" cy="168" r="30" fill="#FFF2CF"/>
    <path d="M0 190 L60 140 L105 168 L170 112 L230 160 L290 120 L350 158 L390 140 V215 H0Z" fill="#7A4C9E" opacity=".75"/>
    <path d="M0 210 L48 176 L98 196 L150 160 L210 200 L268 170 L330 202 L390 180 V230 H0Z" fill="#4A2F7C"/>
    <rect y="222" width="390" height="78" fill="url(#lake${u})"/>
    <rect x="212" y="228" width="40" height="3" rx="1.5" fill="#FFE7B8" opacity=".8"/><rect x="200" y="238" width="64" height="2.5" rx="1.2" fill="#FFE7B8" opacity=".55"/><rect x="190" y="248" width="84" height="2" rx="1" fill="#FFE7B8" opacity=".35"/>
    <path d="M0 222 H390" stroke="#2A1D4D" stroke-width="2" opacity=".5"/></svg>`; };
  const FLAT = 'filter:saturate(.25) contrast(.78) brightness(1.08)';
  // before/after split hero
  const hero = (h) => `<div style="position:relative;height:${h}px;overflow:hidden">
    ${photo(390, h)}
    <div style="position:absolute;inset:0;clip-path:inset(0 50% 0 0)">${photo(390, h, FLAT)}</div>
    <div style="position:absolute;left:194px;top:0;bottom:0;width:2px;background:#fff"></div>
    <div style="position:absolute;left:177px;top:${h/2+10}px;width:36px;height:36px;border-radius:18px;background:#fff;box-shadow:0 4px 12px rgba(0,0,0,.25);display:grid;place-items:center;color:#0F1222">
      <svg viewBox="0 0 24 24" style="width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round"><path d="m9 7-5 5 5 5M15 7l5 5-5 5"/></svg></div>
    <div style="position:absolute;left:14px;bottom:30px;height:26px;padding:0 10px;border-radius:13px;background:rgba(15,18,34,.45);color:#fff;font-size:12px;font-weight:650;display:grid;place-items:center;backdrop-filter:blur(6px)">Before</div>
    <div style="position:absolute;right:14px;bottom:30px;height:26px;padding:0 10px;border-radius:13px;background:rgba(255,255,255,.88);color:#0F1222;font-size:12px;font-weight:650;display:grid;place-items:center">After · Golden Hour</div>
  </div>`;

  // ================= PREMIUM pieces =================
  const plans = (sel = 0, dis = false) => `<div style="display:flex;flex-direction:column;gap:12px;${dis ? 'opacity:.55' : ''}">
    <div class="plan ${sel === 0 ? 'on' : ''}"><div class="save">Save 50%</div><div class="radio">${sel === 0 ? I('check') : ''}</div>
      <div><div class="nm">Yearly</div><div class="sm">7-day free trial</div></div><div class="pr">$59.99 / year<span>$5.00/mo</span></div></div>
    <div class="plan ${sel === 1 ? 'on' : ''}"><div class="radio">${sel === 1 ? I('check') : ''}</div>
      <div><div class="nm">Monthly</div><div class="sm">No trial</div></div><div class="pr">$9.99 / month<span>Billed monthly</span></div></div></div>`;
  const footer = `<div class="foot"><u>Restore purchases</u>·<u>Terms</u>·<u>Privacy</u></div>`;
  const proPaywall = (cta, extra = '') => `<div class="scr lp">
    <div style="position:absolute;top:0;left:0;right:0">${statusBar('#fff')}</div>
    <div style="position:absolute;top:0;left:0;right:0">${hero(300)}</div>
    <div class="closeb">${I('x')}</div>
    <div style="position:absolute;top:276px;left:0;right:0;bottom:0;background:#fff;border-radius:26px 26px 0 0;padding:22px 20px 0">
      <div class="eyebrow">LUMEN PRO</div>
      <h1>Edit like a pro, in one tap</h1>
      <div style="margin:12px 0 18px">
        <div class="ben">${I('wand')}One-tap looks for every photo</div>
        <div class="ben">${I('download')}Full-resolution exports, no watermark</div>
        <div class="ben">${I('cloud')}Unlimited projects, synced everywhere</div></div>
      <div style="display:flex;align-items:center;gap:8px;margin:-4px 0 18px;font-size:13px;color:var(--ink2)"><span style="color:#F5A524;letter-spacing:1px">★★★★★</span><b style="color:var(--ink);font-weight:650">4.8</b>· 12,400 ratings on the App Store</div>
      ${extra}
      ${cta}
      ${footer}
    </div>${home()}</div>`;

  // ================= CHEAP pieces =================
  const cheapPaywall = (over = '') => `<div class="scr lc">${statusBar('#fff')}
    <div style="position:absolute;top:58px;right:18px;font-size:13px;color:rgba(255,255,255,.18)">✕</div>
    <div class="pad"><div class="crown">👑</div>
      <h1>GO PREMIUM</h1><div class="sub">Unlock EVERYTHING ✨ Limited time only!</div>
      ${['✨ Unlimited filters','🚀 2x faster exports','💎 Exclusive premium badge','🎨 100+ AI effects','☁️ Cloud backup','🔥 Priority support','⚡ No ads ever'].map(f => `<div class="feat">${f}</div>`).join('')}
      <div class="big">$1.15<small>/week</small></div>
      <div class="tiny">billed $59.99 annually after 3-day trial, auto-renews unless cancelled 24h before period end</div>
      <div class="btn">CONTINUE</div>
    </div>${over}${home('#fff')}</div>`;

  const cheap = [
    cheapPaywall(),
    // 2 — limit reached, fake urgency + confirmshaming
    `<div class="scr lc" style="background:linear-gradient(180deg,#1a0b3d,#5a1fb8)">${statusBar('#fff')}
      <div class="pad" style="text-align:center;padding-top:30px">
        <div class="badge">🔥 LIMITED OFFER 🔥</div>
        <div style="font-size:30px;font-weight:900;margin-top:18px">You've reached<br>your limit! 😱</div>
        <div style="color:#d9ccff;margin-top:10px;font-size:15px">Upgrade NOW before it's too late</div>
        <div style="margin-top:26px;font-size:13px;font-weight:800;color:#ffcf5c;letter-spacing:1px">OFFER ENDS IN</div>
        <div style="font-size:64px;font-weight:900;color:#ff3d77;font-variant-numeric:tabular-nums;letter-spacing:2px">04:59</div>
        <div style="font-size:15px;margin-top:4px"><s style="opacity:.6">$299.99</s> <b style="font-size:22px">80% OFF</b></div>
        <div style="font-size:13px;color:#ffcf5c;margin-top:12px">🔥 2,391 people upgraded today</div>
        <div class="btn" style="margin-top:28px">UPGRADE NOW</div>
        <div style="margin-top:16px;font-size:11px;color:rgba(255,255,255,.35)">No thanks, I don't like beautiful photos</div>
      </div>${home('#fff')}</div>`,
    // 3 — purchasing: dim spinner
    cheapPaywall(`<div class="dim"><div style="width:58px;height:58px;border-radius:50%;border:5px solid rgba(255,255,255,.25);border-top-color:#fff;transform:rotate(var(--spin,0deg))"></div></div>`),
    // 4 — success: system alert
    cheapPaywall(`<div class="dim"><div class="alert"><div class="b"><div>Success!</div><div>Purchase complete.</div></div><div class="a">OK</div></div></div>`),
    // 5 — failed: generic alert that dumps you out
    cheapPaywall(`<div class="dim"><div class="alert"><div class="b"><div>Error</div><div>Purchase failed.</div></div><div class="a">OK</div></div></div>`),
    // 6 — cancel: guilt trip
    `<div class="scr lc" style="background:#120a2a">${statusBar('#fff')}
      <div class="pad" style="text-align:center;padding-top:90px">
        <div style="font-size:84px">😭</div>
        <div style="font-size:30px;font-weight:900;margin-top:10px">Wait!! Are you<br>REALLY sure?</div>
        <div style="color:#d9ccff;margin-top:14px;font-size:16px;line-height:1.45">You'll lose ALL your edits, presets and memories <b>forever</b>. This cannot be undone!!</div>
        <div class="btn" style="margin-top:40px">💎 KEEP MY PERKS 💎</div>
        <div class="btn" style="margin-top:12px;background:linear-gradient(90deg,#7b2ff7,#ff3d77)">CLAIM 50% OFF INSTEAD 🎁</div>
        <div style="margin-top:26px;font-size:11px;color:rgba(255,255,255,.3)">No, I want to lose everything</div>
      </div>${home('#fff')}</div>`,
  ];

  const ctaTrial = `<div class="btn acc">Start 7-day free trial</div><div class="terms">Free for 7 days, then $59.99/year. Cancel anytime.</div>`;
  const pro = [
    // 1 — the paywall
    proPaywall(plans(0) + `<div style="height:16px"></div>` + ctaTrial),

    // 2 — limit reached: honest trial timeline
    `<div class="scr lp" style="background:#0F1222">
      <div style="position:absolute;top:0;left:0;right:0">${statusBar('#fff')}</div>
      <div style="position:absolute;top:0;left:0;right:0;opacity:.6">${photo(390, 300)}</div>
      <div style="position:absolute;top:150px;left:0;right:0;bottom:0;background:#fff;border-radius:28px 28px 0 0;padding:10px 20px 0">
        <div style="width:38px;height:5px;border-radius:3px;background:#DADDE6;margin:0 auto 18px"></div>
        <div style="display:flex;align-items:center;gap:8px;height:30px;padding:0 12px;border-radius:15px;background:var(--fill);font-size:13px;font-weight:600;color:var(--ink2);width:max-content">${I('download','width:15px;height:15px')}3 of 3 free exports used this week</div>
        <h2 style="margin-top:16px">Try Pro free for 7 days</h2>
        <div class="muted" style="margin-top:6px">Here's exactly how your trial works.</div>
        <div class="tl" style="margin-top:22px">
          <div class="st now"><div class="dot">${I('lock')}</div><b>Today</b><span>Unlimited exports and every look, unlocked.</span></div>
          <div class="st"><div class="dot">${I('bell')}</div><b>Day 5</b><span>We'll remind you that your trial is ending.</span></div>
          <div class="st"><div class="dot">${I('star')}</div><b>Day 7</b><span>You're charged $59.99/year. Cancel anytime before — it's free.</span></div>
        </div>
        <div style="height:8px"></div>
        <div class="btn acc">Start 7-day free trial</div>
        <div class="terms">Free for 7 days, then $59.99/year. Cancel anytime in Settings.</div>
        <div style="text-align:center;margin-top:16px;font-size:15px;font-weight:600;color:var(--ink)">Not now</div>
        ${footer}
      </div>${home()}</div>`,

    // 3 — purchasing: status on the button, nothing hidden
    proPaywall(plans(0, true) + `<div style="height:16px"></div><div class="btn busy"><div class="spin"></div>Confirming with the App Store…</div><div class="terms">Free for 7 days, then $59.99/year. Cancel anytime.</div>`),

    // 4 — success: what unlocked + when the trial ends
    `<div class="scr lp">
      <div style="position:absolute;top:0;left:0;right:0">${statusBar('#fff')}</div>
      <div style="position:absolute;top:0;left:0;right:0;height:330px;overflow:hidden">${photo(390, 330)}
        <div style="position:absolute;inset:0;background:linear-gradient(rgba(15,18,34,0) 55%, #fff)"></div></div>
      <div class="pad" style="position:absolute;top:236px;left:0;right:0;text-align:center">
        <div style="width:72px;height:72px;border-radius:36px;background:var(--accent);margin:0 auto;display:grid;place-items:center;color:#fff;box-shadow:0 10px 24px rgba(47,91,255,.35), 0 0 0 6px #fff">${I('check','width:34px;height:34px;stroke-width:2.6')}</div>
        <h1 style="margin-top:18px">You're Pro</h1>
        <div class="muted" style="margin-top:6px">Everything is unlocked. Go make something beautiful.</div>
        <div class="card" style="margin-top:22px;text-align:left">
          ${[['wand','Every look and one-tap edit'],['download','Full-res exports, no watermark'],['cloud','Unlimited synced projects']].map(([i,l]) => `<div class="row">${I(i,'color:var(--accent)')}${l}${I('check','margin-left:auto;color:var(--ok)')}</div>`).join('')}
        </div>
        <div style="display:flex;gap:12px;align-items:flex-start;text-align:left;margin-top:14px;padding:14px 16px;border-radius:16px;background:var(--accent-soft)">
          ${I('calendar','color:var(--accent);margin-top:1px')}<div style="font-size:13.5px;line-height:1.45;color:var(--ink2)"><b style="color:var(--ink)">Trial ends Dec 15.</b> We'll remind you on Dec 13. Manage or cancel anytime in Settings.</div></div>
        <div class="btn" style="margin-top:20px">Start editing</div>
      </div>${home()}</div>`,

    // 5 — failure: stay, keep selection, recover
    proPaywall(plans(0) + `<div style="height:14px"></div>
      <div class="banner">${I('alert')}<div><b style="font-weight:650">Payment didn't go through.</b> Your card wasn't charged — try again or restore an earlier purchase.</div></div>
      <div style="display:flex;gap:10px;margin-top:12px"><div class="btn acc" style="flex:1.3">${I('refresh','width:18px;height:18px')}Try again</div><div class="btn out" style="flex:1">Restore</div></div>`),

    // 6 — manage / cancel: one clear path, neutral copy
    `<div class="scr lp" style="background:#F6F7FA">${statusBar()}
      <div style="height:50px;display:grid;grid-template-columns:44px 1fr 44px;align-items:center;padding:0 12px">
        <div style="width:38px;height:38px;border-radius:19px;background:#fff;box-shadow:0 0 0 1px var(--line);display:grid;place-items:center">${I('back','width:18px;height:18px')}</div>
        <div style="text-align:center;font-weight:650;font-size:17px">Subscription</div><div></div></div>
      <div class="pad" style="padding-top:10px">
        <div class="card" style="padding:18px 16px;display:flex;gap:14px;align-items:center">
          <div style="width:52px;height:52px;border-radius:14px;overflow:hidden;flex:none">${photo(52, 52)}</div>
          <div><div style="font-weight:700;font-size:17px">Lumen Pro · Yearly</div><div class="small" style="font-size:13.5px;margin-top:2px">$59.99 per year</div></div></div>
        <div class="card" style="margin-top:14px">
          <div class="row">${I('calendar','color:var(--ink2)')}Renews<span class="v">Dec 15, 2026</span></div>
          <div class="row">${I('card','color:var(--ink2)')}Billed through<span class="v">Apple ID</span></div></div>
        <div style="font-size:13px;font-weight:600;color:var(--ink3);margin:22px 4px 8px">Other options</div>
        <div class="card">
          <div class="row">${I('swap','color:var(--ink2)')}Switch to monthly<span class="v">$9.99/mo</span>${I('chev','width:16px;height:16px;color:#C2C6D2')}</div>
          <div class="row">${I('pause','color:var(--ink2)')}Pause for 1 month${I('chev','width:16px;height:16px;color:#C2C6D2;margin-left:auto')}</div></div>
        <div class="btn out" style="margin-top:26px;color:var(--danger)">Cancel subscription</div>
        <div class="small" style="text-align:center;margin-top:10px;padding:0 20px">You'll keep Pro until Dec 15, 2026. You won't be charged again. Your projects stay yours.</div>
        <div style="text-align:center;margin-top:34px;font-size:14.5px;color:var(--ink2)">Questions about billing? <span style="color:var(--accent);font-weight:600">Contact support</span></div>
      </div>${home()}</div>`,
  ];

  const meta = [
    { name: 'Paywall', rule: 'Billed price first. Close button from frame one.' },
    { name: 'Limit reached', rule: 'A trial timeline, not a fake countdown' },
    { name: 'Purchasing', rule: 'Status on the button, not a dim spinner' },
    { name: 'Success', rule: 'Say what unlocked — and when the trial ends' },
    { name: 'Payment failed', rule: 'Keep the selection. Offer Try again + Restore.' },
    { name: 'Cancel', rule: 'Cancel as easy as subscribe. No guilt trips.' },
  ];
  window.LUMEN = { cheap, pro, meta };
})();
