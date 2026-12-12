/* ============================================================
   chatbot.js — "Ask Ritesh" assistant.
   Self-contained: answers come from the site's own content, no API
   key, no server. Understands English and romanized Nepali.
   Pairs with chatbot.css (loaded automatically).
   ============================================================ */
(function () {
  'use strict';
  if (window.__rkBot) return;
  window.__rkBot = true;

  var VERSION = '20261212a';
  var STORE = 'rk-bot-v1';
  var EMAIL = 'riteshkatwal25@gmail.com';

  /* ---------- knowledge ---------- */
  // Each intent: keywords (stems, matched as word prefixes), answers in en / ne
  // (romanized Nepali), optional link chips and follow-up suggestions.
  var K = [
    {
      id: 'greet',
      k: ['hi', 'hello', 'hey', 'namaste', 'namaskar', 'hola', 'yo', 'sup', 'good morning', 'good evening', 'k cha', 'kasto cha', 'sanchai'],
      weak: true,
      en: "Hey! I can tell you about Ritesh's work, skills, experience and how to reach him. What would you like to know?",
      ne: "Namaste! Ritesh ko kaam, skills, experience ra contact ko barema sodhna saknuhuncha. K jannu huncha?",
      s: ['about', 'skills', 'portfolio', 'contact']
    },
    {
      id: 'about',
      k: ['who', 'about', 'ritesh', 'rameshwor', 'introduce', 'intro', 'yourself', 'ko ho', 'ko hun', 'chinaunu', 'barema', 'bio', 'profile', 'summary'],
      weak: true,
      en: "Ritesh (Rameshwor) Katuwal is a video editor, photographer and content creator. Kathmandu-born and now based in Dubai, he has 7+ years across digital marketing, SEO content, video editing and junior accounting.",
      ne: "Ritesh (Rameshwor) Katuwal video editor, photographer ra content creator hunuhuncha. Kathmandu ma janmanu bhayeko, ahile Dubai ma basnu huncha. Digital marketing, SEO content, video editing ra junior accounting ma 7+ barsa ko anubhav cha.",
      l: [['About', 'about.html']],
      s: ['experience', 'skills', 'contact']
    },
    {
      id: 'location',
      k: ['where', 'location', 'live', 'based', 'dubai', 'uae', 'nepal', 'kathmandu', 'country', 'city', 'kaha', 'kata', 'basnu', 'bascha', 'sharjah'],
      en: "He's based in Dubai, UAE, and can work in Dubai and Sharjah. Originally from Kathmandu, Nepal.",
      ne: "Uhaa Dubai, UAE ma basnu huncha, Dubai ra Sharjah duwai tira kaam garna milcha. Ghar Kathmandu, Nepal ho.",
      s: ['availability', 'contact']
    },
    {
      id: 'contact',
      k: ['contact', 'email', 'mail', 'reach', 'message', 'touch', 'talk', 'connect', 'sampark', 'phone', 'number', 'whatsapp', 'call'],
      en: "The best way is email: " + EMAIL + ". You can also message him on LinkedIn or Instagram.",
      ne: "Email garnu sabai bhanda ramro: " + EMAIL + ". LinkedIn wa Instagram ma pani message garna saknu huncha.",
      l: [['Send email', 'mailto:' + EMAIL], ['LinkedIn', 'https://www.linkedin.com/in/riteshkatwal/'], ['Instagram', 'https://www.instagram.com/riteshhrk/']],
      copy: true,
      s: ['availability', 'portfolio']
    },
    {
      id: 'availability',
      k: ['available', 'availability', 'hire', 'hiring', 'job', 'vacancy', 'freelance', 'contract', 'part time', 'full time', 'part-time', 'full-time', 'open to', 'work with', 'rate', 'price', 'charge', 'cost', 'salary', 'pay', 'talab', 'kaam', 'jagir', 'khali', 'paisa', 'rakhna'],
      en: "He's available for full-time roles and open to contract, part-time and freelance work, in Dubai and Sharjah or remote. For rates and details, email " + EMAIL + ".",
      ne: "Uhaa full-time role ko lagi available hunuhuncha, contract, part-time ra freelance kaam pani garna milcha (Dubai, Sharjah wa remote). Rate ra detail ko lagi " + EMAIL + " ma email garnus.",
      l: [['Send email', 'mailto:' + EMAIL]],
      copy: true,
      s: ['experience', 'skills']
    },
    {
      id: 'experience',
      k: ['experience', 'career', 'worked', 'company', 'companies', 'employer', 'history', 'cv', 'resume', 'background', 'years', 'anubhav', 'barsa', 'kati barsa', 'prabhu', 'jwc', 'hansikar', 'top nepal', 'ims'],
      en: "7+ years across 6 roles:\n• Freelance Video Editor, Remote (Dec 2025 – Apr 2026)\n• Junior Accountant & Social Media Manager, Prabhu Motors (Oct 2021 – Jan 2026)\n• SEO Content Editor, JWC India (Mar 2024 – Dec 2025)\n• SEO Content Writer, Hansikar (Nov 2022 – Mar 2024)\n• Content Writer, Top Nepal (Apr 2020 – Nov 2022)\n• Sales Executive, IMS Group Nepal (Oct 2017 – Jan 2019)",
      ne: "7+ barsa, 6 ota role ma kaam:\n• Freelance Video Editor, Remote (Dec 2025 – Apr 2026)\n• Junior Accountant & Social Media Manager, Prabhu Motors (Oct 2021 – Jan 2026)\n• SEO Content Editor, JWC India (Mar 2024 – Dec 2025)\n• SEO Content Writer, Hansikar (Nov 2022 – Mar 2024)\n• Content Writer, Top Nepal (Apr 2020 – Nov 2022)\n• Sales Executive, IMS Group Nepal (Oct 2017 – Jan 2019)",
      l: [['Experience', 'experience.html']],
      s: ['skills', 'video', 'availability']
    },
    {
      id: 'skills',
      k: ['skill', 'skills', 'tool', 'tools', 'software', 'good at', 'expertise', 'speciali', 'service', 'offer', 'what can', 'what does', 'seep', 'k k', 'janchan', 'audaincha', 'excel', 'canva', 'figma', 'seo', 'marketing'],
      en: "Main skills:\n• Video: Premiere Pro, CapCut, Filmora, scripting, subtitles, thumbnails\n• Photography: Lightroom, Canon & Sony bodies\n• Marketing: SEO, content strategy, social media, campaign reporting\n• Accounting: Tally ERP / Prime, bookkeeping, bank reconciliation\n• Tools: Excel, Google Workspace, Canva, Figma (basic), HTML/CSS",
      ne: "Mukhya skills:\n• Video: Premiere Pro, CapCut, Filmora, script, subtitle, thumbnail\n• Photography: Lightroom, Canon ra Sony camera\n• Marketing: SEO, content strategy, social media, report\n• Accounting: Tally ERP / Prime, bookkeeping, bank reconciliation\n• Tools: Excel, Google Workspace, Canva, Figma (basic), HTML/CSS",
      l: [['Skills', 'skills.html']],
      s: ['video', 'photo', 'certifications']
    },
    {
      id: 'video',
      k: ['video', 'edit', 'editing', 'editor', 'premiere', 'capcut', 'filmora', 'reel', 'reels', 'short', 'shorts', 'tiktok video', 'subtitle', 'thumbnail', 'color grad', 'colour grad', 'motion'],
      en: "Video editing is his main craft: short-form reels cut, captioned and colour-graded for TikTok, Reels and Shorts, in Premiere Pro and CapCut. As a freelancer he delivered up to 5 videos a day, and his own channel has videos past 500K–1M+ views.",
      ne: "Video editing uhaa ko mukhya kaam ho: TikTok, Reels ra Shorts ko lagi short-form video, caption ra colour grading sahit, Premiere Pro ra CapCut ma. Freelance ma din ko 5 ota samma video delivery garnu bhayo, ra afnai channel ka video haru 500K–1M+ views pugeka chan.",
      l: [['See video work', 'portfolio.html']],
      s: ['channels', 'portfolio', 'availability']
    },
    {
      id: 'photo',
      k: ['photo', 'photos', 'photography', 'photographer', 'picture', 'pictures', 'shoot', 'camera', 'gear', 'canon', 'sony', 'gopro', 'dji', 'lens', 'lightroom', 'tasbir', 'foto'],
      en: "He shoots travel, street, festival and sports photos, from Nepal to Switzerland and the Czech Republic. Gear he knows well: Canon EOS 2000D and 200D Mark II, Sony α6600 and α7 III, GoPro and DJI Osmo Pocket 3.",
      ne: "Uhaa travel, street, festival ra sports photo khichnu huncha, Nepal dekhi Switzerland ra Czech Republic samma. Camera: Canon EOS 2000D, 200D Mark II, Sony α6600, α7 III, GoPro ra DJI Osmo Pocket 3.",
      l: [['Photography', 'photography.html'], ['Gear', 'portfolio.html']],
      s: ['portfolio', 'video']
    },
    {
      id: 'portfolio',
      k: ['portfolio', 'work', 'works', 'sample', 'samples', 'project', 'projects', 'show', 'example', 'gallery', 'album', 'kaam dekhau', 'herna'],
      weak: true,
      en: "The portfolio has video edits (Baba Adventure, Prabhu Motors, the Street Dogs music video), photo albums like Switzerland, Brno and Tihar 2024, plus his camera gear.",
      ne: "Portfolio ma video edit (Baba Adventure, Prabhu Motors, Street Dogs music video), Switzerland, Brno, Tihar 2024 jasta photo album, ra camera gear haru chan.",
      l: [["Ritesh's Portfolio", 'portfolio.html'], ['Photography', 'photography.html']],
      s: ['video', 'photo', 'contact']
    },
    {
      id: 'channels',
      k: ['channel', 'channels', 'youtube', 'tiktok', 'subscriber', 'follower', 'followers', 'history channel', 'nepal history', 'mythology', 'gizmokura', 'vlog', 'creator'],
      en: "He runs Nepal History Channel (Nepali history & mythology, 28K+ followers, several viral videos) on YouTube, TikTok and Instagram, plus Ritesh Katwal (travel & culture) and GizmoKura (tech reviews) on YouTube.",
      ne: "Uhaa Nepal History Channel chalaunu huncha (Nepali itihas ra mythology, 28K+ followers, dherai viral video) YouTube, TikTok ra Instagram ma. Sathai YouTube ma Ritesh Katwal (travel) ra GizmoKura (tech review) pani cha.",
      l: [['Channels', 'youtube.html'], ['TikTok', 'https://www.tiktok.com/@nepalhistory.chan']],
      s: ['video', 'social']
    },
    {
      id: 'social',
      k: ['social', 'instagram', 'insta', 'linkedin', 'facebook', 'fb', 'follow', 'handle', 'account'],
      en: "Find him here:\n• Instagram @riteshhrk\n• LinkedIn /in/riteshkatwal\n• YouTube @RiteshKatwal\n• Facebook",
      ne: "Yaha bhetnu huncha:\n• Instagram @riteshhrk\n• LinkedIn /in/riteshkatwal\n• YouTube @RiteshKatwal\n• Facebook",
      l: [['Instagram', 'https://www.instagram.com/riteshhrk/'], ['LinkedIn', 'https://www.linkedin.com/in/riteshkatwal/'], ['YouTube', 'https://www.youtube.com/@RiteshKatwal'], ['Facebook', 'https://www.facebook.com/profile.php?id=100063894348763']],
      s: ['channels', 'contact']
    },
    {
      id: 'education',
      k: ['education', 'study', 'studied', 'degree', 'university', 'college', 'bachelor', 'qualification', 'padhai', 'padhnu', 'padheko', 'bbs'],
      en: "He holds a Bachelor of Business Studies (BBS).",
      ne: "Uhaa le Bachelor of Business Studies (BBS) padhnu bhayeko cha.",
      s: ['certifications', 'experience']
    },
    {
      id: 'certifications',
      k: ['certificat', 'certified', 'course', 'courses', 'training', 'linkedin learning', 'license'],
      en: "Certifications (LinkedIn Learning): Understanding Logistics, Excel Essential Training (Microsoft 365), Accounting Foundations: Bookkeeping, and Communicating with Confidence.",
      ne: "Certifications (LinkedIn Learning): Understanding Logistics, Excel Essential Training (Microsoft 365), Accounting Foundations: Bookkeeping, ra Communicating with Confidence.",
      l: [['Certifications', 'skills.html#certifications']],
      s: ['skills', 'education']
    },
    {
      id: 'languages',
      k: ['language', 'languages', 'speak', 'english', 'hindi', 'nepali', 'bhasa', 'bolnu'],
      en: "Nepali (native), English (fluent) and Hindi (fluent).",
      ne: "Nepali (matri bhasa), English ra Hindi dherai ramro bolnu huncha.",
      s: ['about', 'contact']
    },
    {
      id: 'accounting',
      k: ['accounting', 'accountant', 'accounts', 'bookkeeping', 'finance', 'invoice', 'reconciliation', 'tally', 'lekha', 'hisab'],
      en: "At Prabhu Motors (2021–2026) he handled invoices, receipts, payments and bank reconciliations in Tally ERP, and supported monthly bookkeeping and accounts reporting.",
      ne: "Prabhu Motors ma (2021–2026) Tally ERP ma invoice, receipt, payment ra bank reconciliation, sathai monthly bookkeeping ra report ko kaam garnu bhayo.",
      s: ['experience', 'skills']
    },
    {
      id: 'blog',
      k: ['blog', 'story', 'stories', 'write', 'writing', 'article', 'post', 'dubai journey', '3 months', 'three months', 'katha'],
      en: "His blog has personal notes and stories. The latest is \"3 Months in Dubai\", about leaving home on 2 August 2026 and the first three months after.",
      ne: "Blog ma personal katha haru chan. Pachillo post \"3 Months in Dubai\" ho, 2 August 2026 ma ghar chodera Dubai aayeko ra pahila ko 3 mahina ko barema.",
      l: [['Read the blog', 'blog.html'], ['3 Months in Dubai', '3-months-in-dubai.html']],
      s: ['about', 'channels']
    },
    {
      id: 'sports',
      k: ['sport', 'sports', 'football', 'score', 'scores', 'match', 'live score', 'cricket', 'premier league', 'khel'],
      en: "There's a Live Sports page on the site with live scores and fixtures.",
      ne: "Site ma Live Sports page cha, jaha live score ra fixtures herna milcha.",
      l: [['Live Sports', 'sports.html']],
      s: ['portfolio', 'about']
    },
    {
      id: 'bot',
      k: ['are you', 'you a bot', 'bot', 'ai', 'robot', 'human', 'real person', 'timi ko', 'tapai ko', 'chatgpt', 'who made'],
      en: "I'm a small assistant built into this site. My answers come from the site's own pages. For anything personal, email Ritesh directly.",
      ne: "Ma yo site ma banayeko sano assistant hu. Mero jawaf site ka page haru bata aauchan. Aru kura ko lagi Ritesh lai sidhai email garnus.",
      l: [['Send email', 'mailto:' + EMAIL]],
      s: ['about', 'contact']
    },
    {
      id: 'thanks',
      k: ['thanks', 'thank', 'thx', 'ty', 'dhanyabad', 'dhanyavad', 'great', 'nice', 'cool', 'awesome', 'ramro', 'babal', 'ok', 'okay', 'bye', 'goodbye', 'see you'],
      weak: true,
      en: "Anytime! If you want to work together, " + EMAIL + " is the quickest way.",
      ne: "Dhanyabad! Sangai kaam garna chahanu huncha bhane " + EMAIL + " ma email garnus.",
      s: ['portfolio', 'contact']
    }
  ];
  var BY = {};
  K.forEach(function (i) { BY[i.id] = i; });

  var CHIP = {
    about: ['Who is Ritesh?', 'Ritesh ko ho?'],
    experience: ['Experience', 'Experience'],
    skills: ['Skills', 'Skills'],
    video: ['Video editing', 'Video editing'],
    photo: ['Photography', 'Photography'],
    portfolio: ['Portfolio', 'Portfolio'],
    contact: ['Contact', 'Sampark'],
    availability: ['Available for work?', 'Kaam ko lagi available?'],
    channels: ['Channels', 'Channels'],
    social: ['Socials', 'Socials'],
    certifications: ['Certifications', 'Certifications'],
    education: ['Education', 'Padhai']
  };

  // Romanized Nepali signal words. Two or more hits (or one strong) = reply in Nepali.
  var NE_STRONG = ['ho', 'cha', 'chha', 'huncha', 'hunuhuncha', 'kasari', 'kaha', 'kati', 'garne', 'garnu', 'garnus', 'ke', 'k', 'kun', 'kina', 'timi', 'tapai', 'tapain', 'hajur', 'mero', 'uhaa', 'uha', 'bhaneko', 'xa', 'ni', 'ra', 'lai', 'ko', 'ma', 'pani', 'kasto', 'namaste', 'dhanyabad', 'dhanyavad', 'sathi', 'dai', 'bro', 'sanchai', 'babal', 'kaam', 'barema', 'sampark', 'padhai', 'jagir', 'aaucha', 'aauncha', 'aucha', 'auncha', 'sakcha', 'sakchan', 'bascha', 'hau', 'hola', 'garcha', 'gareko', 'chan', 'chaina'];
  var EN_HINT = ['the', 'is', 'are', 'what', 'how', 'does', 'do', 'can', 'his', 'he', 'you', 'your', 'about', 'with', 'for', 'and', 'of', 'to'];

  var FALLBACK = {
    en: "I'm not sure about that one. I can help with his experience, skills, portfolio, channels or contact. For anything else, email " + EMAIL + ".",
    ne: "Yo kura ma pakka bhayena. Experience, skills, portfolio, channels wa contact ko barema sodhnu hola. Aru kura ko lagi " + EMAIL + " ma email garnus."
  };

  /* ---------- matching ---------- */
  function norm(t) {
    return (' ' + String(t).toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9@.+\-ऀ-ॿ ]+/g, ' ').replace(/\s+/g, ' ') + ' ');
  }
  function words(t) { return norm(t).trim().split(' ').filter(Boolean); }

  function detectLang(text) {
    var w = words(text), ne = 0, en = 0;
    if (/[ऀ-ॿ]/.test(text)) return 'ne';
    w.forEach(function (x) {
      if (NE_STRONG.indexOf(x) > -1) ne++;
      if (EN_HINT.indexOf(x) > -1) en++;
    });
    if (ne >= 2 && ne >= en) return 'ne';
    if (ne >= 1 && en === 0) return 'ne';
    if (en > ne) return 'en';
    return null;
  }

  function score(text, intent) {
    var n = norm(text), s = 0;
    intent.k.forEach(function (kw) {
      if (kw.indexOf(' ') > -1) {
        if (n.indexOf(' ' + kw) > -1) s += 3;
      } else if (kw.length <= 3) {
        if (n.indexOf(' ' + kw + ' ') > -1) s += 2;
      } else if (n.indexOf(' ' + kw) > -1) {
        s += 2;
      }
    });
    if (intent.weak) s -= 0.5;
    return s;
  }

  function match(text) {
    var best = null, bs = 0;
    K.forEach(function (i) {
      var s = score(text, i);
      if (s > bs) { bs = s; best = i; }
    });
    return bs >= 1.5 ? best : null;
  }

  /* ---------- state ---------- */
  var state = { lang: null, log: [], open: false };
  try {
    var saved = JSON.parse(sessionStorage.getItem(STORE) || 'null');
    if (saved && Array.isArray(saved.log)) state = saved;
  } catch (e) {}
  function save() {
    try { sessionStorage.setItem(STORE, JSON.stringify({ lang: state.lang, log: state.log.slice(-40), open: state.open })); } catch (e) {}
  }
  function L() { return state.lang || 'en'; }

  /* ---------- DOM ---------- */
  function h(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }
  function fmt(s) {
    var out = esc(s).replace(/\n/g, '<br>');
    return out.replace(new RegExp(EMAIL.replace(/\./g, '\\.'), 'g'), '<a href="mailto:' + EMAIL + '">' + EMAIL + '</a>');
  }

  var ICON_CHAT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.9-.9L3 20.5l1.5-4.6A8.4 8.4 0 0 1 3 11.5 8.6 8.6 0 0 1 12 3a8.6 8.6 0 0 1 9 8.5z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" stroke-width="2.6"/></svg>';
  var ICON_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var ICON_SEND = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></svg>';
  var ICON_RESET = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>';

  var root, btn, panel, list, form, input, chipsRow, lastFocus;

  function build() {
    var css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'chatbot.css?v=' + VERSION;
    document.head.appendChild(css);

    root = h('div', 'rkb');
    root.setAttribute('data-rkb', '');

    btn = h('button', 'rkb-btn', '<span class="rkb-btn-i rkb-i-chat">' + ICON_CHAT + '</span><span class="rkb-btn-i rkb-i-x">' + ICON_X + '</span>');
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Chat with Ritesh\'s assistant');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'rkb-panel');

    panel = h('section', 'rkb-panel');
    panel.id = 'rkb-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Ask Ritesh');
    panel.hidden = true;
    panel.innerHTML =
      '<header class="rkb-head">' +
        '<span class="rkb-av"><img src="profile.jpg" alt="" width="40" height="40" decoding="async"><i class="rkb-dot"></i></span>' +
        '<span class="rkb-who"><b>Ask Ritesh</b><small>Assistant</small></span>' +
        '<button type="button" class="rkb-hbtn rkb-reset" aria-label="Clear chat" title="Clear chat">' + ICON_RESET + '</button>' +
        '<button type="button" class="rkb-hbtn rkb-close" aria-label="Close chat">' + ICON_X + '</button>' +
      '</header>' +
      '<div class="rkb-list" role="log" aria-live="polite"></div>' +
      '<div class="rkb-chips"></div>' +
      '<form class="rkb-form" autocomplete="off">' +
        '<input class="rkb-in" type="text" enterkeyhint="send" maxlength="300" aria-label="Type a message" placeholder="Ask anything…">' +
        '<button class="rkb-send" type="submit" aria-label="Send" disabled>' + ICON_SEND + '</button>' +
      '</form>';

    root.appendChild(panel);
    root.appendChild(btn);
    document.body.appendChild(root);

    list = panel.querySelector('.rkb-list');
    chipsRow = panel.querySelector('.rkb-chips');
    form = panel.querySelector('.rkb-form');
    input = panel.querySelector('.rkb-in');
    var send = panel.querySelector('.rkb-send');

    btn.addEventListener('click', function () { toggle(); });
    panel.querySelector('.rkb-close').addEventListener('click', function () { toggle(false); });
    panel.querySelector('.rkb-reset').addEventListener('click', reset);
    input.addEventListener('input', function () { send.disabled = !input.value.trim(); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = input.value.trim();
      if (!v) return;
      input.value = '';
      send.disabled = true;
      ask(v);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && state.open) { toggle(false); }
    });

    renderLog();
    placeAboveToggle();
    window.addEventListener('resize', placeAboveToggle);
    // theme.js may add its toggle after us
    setTimeout(placeAboveToggle, 400);
    setTimeout(placeAboveToggle, 1500);

    if (state.open) toggle(true, true);
    requestAnimationFrame(function () { root.classList.add('rkb-in-view'); });
  }

  // Stack the launcher above the theme toggle so the two never overlap.
  function placeAboveToggle() {
    var t = document.getElementById('themeToggle');
    var right = 20, bottom = 20;
    if (t) {
      var cs = getComputedStyle(t);
      if (cs.display !== 'none' && cs.position === 'fixed') {
        var r = t.getBoundingClientRect();
        var vw = document.documentElement.clientWidth;
        right = Math.max(12, Math.round(vw - r.right - (56 - r.width) / 2));
        bottom = Math.round(window.innerHeight - r.top + 12);
      }
    }
    root.style.setProperty('--rkb-r', right + 'px');
    root.style.setProperty('--rkb-b', bottom + 'px');
  }

  function toggle(force, instant) {
    var open = typeof force === 'boolean' ? force : !state.open;
    state.open = open;
    save();
    btn.setAttribute('aria-expanded', String(open));
    root.classList.toggle('rkb-open', open);
    if (open) {
      lastFocus = document.activeElement;
      panel.hidden = false;
      if (instant) panel.classList.add('rkb-show');
      else requestAnimationFrame(function () { requestAnimationFrame(function () { panel.classList.add('rkb-show'); }); });
      if (!state.log.length) welcome();
      list.scrollTop = list.scrollHeight;
      if (!instant && window.matchMedia('(hover:hover)').matches) setTimeout(function () { input.focus({ preventScroll: true }); }, 220);
      document.documentElement.classList.add('rkb-lock');
    } else {
      panel.classList.remove('rkb-show');
      document.documentElement.classList.remove('rkb-lock');
      setTimeout(function () { if (!state.open) panel.hidden = true; }, 320);
      if (lastFocus && lastFocus.focus && panel.contains(document.activeElement)) btn.focus({ preventScroll: true });
    }
  }

  function welcome() {
    push({ who: 'bot', t: { en: "Hi! I'm Ritesh's assistant. Ask me about his work, skills, experience or how to get in touch. Nepali ma pani sodhna saknu huncha.", ne: "Namaste! Ma Ritesh ko assistant hu. Uhaa ko kaam, skills, experience wa contact ko barema sodhnus. You can ask in English too." }, s: ['about', 'portfolio', 'availability', 'contact'] }, true);
  }

  function reset() {
    state.log = [];
    state.lang = null;
    list.innerHTML = '';
    save();
    welcome();
  }

  function push(msg, animate) {
    state.log.push(msg);
    save();
    draw(msg, animate);
    chips(msg.s);
    list.scrollTop = list.scrollHeight;
  }

  function textOf(msg) {
    if (typeof msg.t === 'string') return msg.t;
    return msg.t[L()] || msg.t.en;
  }

  function draw(msg, animate) {
    var row = h('div', 'rkb-row rkb-' + msg.who + (animate ? ' rkb-pop' : ''));
    var b = h('div', 'rkb-bub', msg.who === 'me' ? esc(msg.t) : fmt(textOf(msg)));
    row.appendChild(b);
    if (msg.l && msg.l.length) {
      var lk = h('div', 'rkb-links');
      msg.l.forEach(function (x) {
        var a = h('a', 'rkb-link', esc(x[0]) + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>');
        a.href = x[1];
        if (/^https?:/.test(x[1])) { a.target = '_blank'; a.rel = 'noopener'; }
        lk.appendChild(a);
      });
      if (msg.copy) {
        var c = h('button', 'rkb-link rkb-copy', 'Copy email');
        c.type = 'button';
        c.addEventListener('click', function () {
          var done = function () { c.textContent = 'Copied ✓'; setTimeout(function () { c.textContent = 'Copy email'; }, 1600); };
          if (navigator.clipboard) navigator.clipboard.writeText(EMAIL).then(done, done); else done();
        });
        lk.appendChild(c);
      }
      row.appendChild(lk);
    }
    list.appendChild(row);
    list.scrollTop = list.scrollHeight;
  }

  function renderLog() {
    list.innerHTML = '';
    state.log.forEach(function (m) { draw(m, false); });
    var last = state.log[state.log.length - 1];
    chips(last && last.s);
    list.scrollTop = list.scrollHeight;
  }

  function chips(ids) {
    chipsRow.innerHTML = '';
    (ids || []).forEach(function (id) {
      var c = CHIP[id];
      if (!c) return;
      var b = h('button', 'rkb-chip', esc(c[L() === 'ne' ? 1 : 0]));
      b.type = 'button';
      b.addEventListener('click', function () { ask(c[L() === 'ne' ? 1 : 0], id); });
      chipsRow.appendChild(b);
    });
    chipsRow.hidden = !chipsRow.children.length;
  }

  var busy = false;
  function ask(text, forced) {
    if (busy) return;
    var lang = detectLang(text);
    if (lang) state.lang = lang;
    push({ who: 'me', t: text }, true);
    chipsRow.innerHTML = '';
    chipsRow.hidden = true;

    var intent = forced ? BY[forced] : match(text);
    var reply = intent
      ? { who: 'bot', t: { en: intent.en, ne: intent.ne }, l: intent.l, copy: intent.copy, s: intent.s }
      : { who: 'bot', t: FALLBACK, l: [['Send email', 'mailto:' + EMAIL]], s: ['experience', 'skills', 'portfolio', 'contact'] };
    // freeze the language used for this reply
    reply.t = textOf(reply);

    busy = true;
    var typing = h('div', 'rkb-row rkb-bot rkb-pop', '<div class="rkb-bub rkb-typing" aria-label="Typing"><i></i><i></i><i></i></div>');
    list.appendChild(typing);
    list.scrollTop = list.scrollHeight;
    var delay = Math.min(1100, 380 + reply.t.length * 2.2);
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) delay = 120;
    setTimeout(function () {
      typing.remove();
      busy = false;
      push(reply, true);
    }, delay);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
