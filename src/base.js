/* ===================================================================
   Polash AI OS — shared front-end logic
   No backend, no API keys. Everything runs in the browser.
   =================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function store(k, v) {
    try {
      if (v === undefined) return localStorage.getItem(k);
      localStorage.setItem(k, v);
    } catch (e) { /* private mode */ }
    return v;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------------- Dictionary ---------------- */
  var I18N = {
    en: {
      brandSub: "Personal AI OS",
      nav_start: "Start", nav_tools: "AI Tools", nav_services: "Services", nav_apps: "Apps",
      nav_work: "Work", nav_pricing: "Pricing", nav_blog: "Insights",
      nav_time: "World Clock", nav_grow: "Learn & Grow", nav_contact: "Contact",
      eyebrow: "Open for projects · Dhaka", eyebrow2: "Ready when you are",
      h1: '<a class="h1-link" href="#work">Build.</a> <a class="h1-link" href="#grow">Learn.</a> <a class="h1-link" href="#pricing">Earn.</a> <a class="h1-link" href="#youtube"><span class="grad-text">Grow.</span></a>',
      heroLead: "A calm, fast AI workspace for everything I build — web projects, 500+ curated AI tools, freelancing, teaching and 13 YouTube channels. One place, no clutter.",
      cta_project: "Start a project", cta_tools: "Explore AI tools", cta_ask: "Ask the assistant",
      stat_years: "Years freelancing", stat_projects: "Projects delivered", stat_channels: "YouTube channels", stat_tools: "AI tools curated",
      asst_title: "Polash Assistant", asst_status: "Online · smart mode",
      asst_placeholder: "Ask anything…", asst_send: "Send",
      asst_hello: "Hi! I can answer about Polash, services, hiring, AI tools, pricing, contact and the time in Dhaka. Pick a topic or type below.",
      sugg_who: "Who is Polash?", sugg_services: "Services", sugg_hire: "How to hire?", sugg_price: "Pricing", sugg_tools: "Best AI tools", sugg_contact: "Contact", sugg_work: "Recent work",
      start_title: "Quick start", start_sub: "Jump straight into your daily flows",
      start_link: "Need something else? →",
      act1_t: "Ask an AI assistant", act2_t: "Build a project", act3_t: "Start a project", act3_d: "Send a brief in 2 minutes",
      act4_t: "Learn something", act4_d: "Courses · teaching · vault", act5_t: "Show my work", act5_d: "Services & case studies",
      act6_t: "Connected apps", act6_d: "Mail · Drive · Docs · Dropbox",
      tools_title: "AI Tools Hub", tools_sub: "Hand-picked tools, searchable and categorised", tools_count: "tools",
      tools_search_ph: "Search tools…", cat_all: "All", free_tag: "Free tier", open: "Open",
      no_results: "Nothing matches. Try another word.", services_title: "Services", services_sub: "What I can build and grow for you",
      services_link: "Request a quote →",
      svc1_t: "Web Development", svc1_d: "Fast, responsive websites, landing pages and web apps.",
      svc2_t: "AI Tools & Automation", svc2_d: "Custom AI workflows, bots and time-saving automation.",
      svc3_t: "SEO", svc3_d: "Strategy, technical audits and keyword-led content.",
      svc4_t: "Digital Marketing", svc4_d: "Campaigns, funnels and clear reporting on what works.",
      svc5_t: "YouTube Growth", svc5_d: "Scripts, planning and packaging for channels that grow.",
      svc6_t: "Virtual Assistance", svc6_d: "Reliable admin, research and inbox support.",
      apps_title: "Connected apps", apps_sub: "One tap opens each app in a new tab",
      app_mail: "Mail", app_files: "Files · Sheets", app_docs: "Documents", app_share: "File sharing", app_backup: "Backup",
      time_title: "World clock", time_sub: "Dhaka and my markets, right now", time_live: "Live",
      home_base: "Home base", same: "Same as Dhaka", vsDhaka: "vs Dhaka",
      grow_title: "Learn & Grow", grow_sub: "Teaching, content and knowledge in one place",
      grow1_t: "Teaching", grow1_d: "Lessons, quizzes and slides for learners.",
      grow2_t: "YouTube Network", grow2_d: "13 channels run as one connected system.",
      grow3_t: "Knowledge Vault", grow3_d: "Notes, prompts and certificates, always handy.",
      contact_title: "Let's build something great together",
      contact_sub: "Projects, partnerships or a quick question — I usually reply within a few hours.",
      re_1: "Free 20-minute intro call", re_2: "Written quote before work starts", re_3: "Fixed scope, clear deadlines",
      form_name: "Your name", form_name_ph: "e.g. Rahim", form_type: "Project type",
      opt_web: "Website", opt_ai: "AI tool / automation", opt_seo: "SEO", opt_mkt: "Digital marketing", opt_yt: "YouTube", opt_other: "Other",
      form_msg: "Tell me about your project", form_msg_ph: "Goal, deadline, budget range…",
      form_send: "Open email draft", form_wa: "Chat on WhatsApp",
      form_fix: "Please add your name and a short brief.",
      footer_rights: "All rights reserved.", to_top: "Top",
      palette_ph: "Search sections, tools, actions…", palette_hint: "↑↓ navigate · Enter open · Esc close",
       act_lang: "Switch language (বাংলা / English)", act_theme: "Toggle dark / light theme",
       set_ai_t: "Live AI backend", set_ai_d: "Connect a Cloudflare Worker proxy — the assistant then answers any question with a real AI (free tier)", set_ai_cfg: "Configure", set_ai_cfg_d: "Save, test or clear the Worker URL — the AI key never touches your browser", set_ai_save: "Save", set_ai_test: "Test", set_ai_clear: "Clear",
      nav_prompts: "Prompts", nav_designs: "Designs",
      nav_vault: "Vault", nav_workspace: "Workspace", nav_youtube: "YouTube", nav_aifree: "Free AI",
      nav_automation: "Automation", nav_studio: "Studio", nav_settings: "Settings",
      vault_title: "Knowledge Vault", vault_sub: "Your second brain — notes, battle-tested prompts and certificates, saved on this device",
      vault_count: "items", vault_tab_notes: "Notes", vault_tab_prompts: "Prompts", vault_tab_certs: "Certificates",
      vault_search_ph: "Search vault…",
      ws_title: "Playbook Workspace", ws_sub: "Everything I build, ship and reuse — one organized system instead of scattered files",
      ws_count: "collections", ws_term: "AGENT TERMINAL — LIVE SYSTEM LOGS",
      ws_chains: "AI Prompt Library", ws_chains_sub: "Reusable prompt chains for my daily work",
      yt_title: "YouTube Ecosystem", yt_sub: "Mystic Globe Docs — one documentary brand published through 13 channels, one per market",
      yt_count: "channels", yt_brand: "Mystic Globe Docs Network",
      yt_brand_p: "Channel cards, analytics, production workflow and the full research → publish toolchain — the same repeatable pipeline for every hub.",
      yt_net: "Channel Network", yt_net_sub: "Each hub runs its own market, language and format",
      yt_cal: "Content Calendar", yt_cal_sub: "Upload slots across all 13 hubs — research → publish in one view", yt_cal_add: "Add slot",
      yt_flow: "Content Workflow", yt_flow_sub: "The same repeatable pipeline for every hub",
      yt_kit: "Production Toolkit", yt_kit_sub: "Research, scripts, thumbnails, video, audio and publishing",
      fa_title: "Free AI Hub", fa_sub: "কোন ফ্রি AI কোন কাজে সেরা — সৎ তুলনামূলক রিপোর্ট, তারপর সব টুলের লাইভ ডিরেক্টরি",
      fa_count: "free tools", fa_report_h: "🧭 সৎ রিপোর্ট: কোন AI কোন কাজে সেরা?",
      fa_report_p: "সব কাজে সেরা বলে কিছু নেই — কাজ অনুযায়ী জয়ী বদলায়। <b>Arena Agent Mode</b>-এর শক্তি হলো আসল কাজ করে দেওয়া (ফাইল বানানো, কোড চালানো, APK বিল্ড, GitHub push)। নির্দিষ্ট কাজে নিচের ফ্রি টুলগুলো এগিয়ে থাকতে পারে:",
      fa_gen_h: "🤖 সাধারণ ফ্রি AI (চ্যাট / লেখা / রিসার্চ)", fa_agent_h: "🛠️ ফ্রি AI Agent (কোডিং — যারা নিজে কাজ করে)",
      fa_rec_h: "🎯 আমার পরামর্শ (আপনার জন্য)", fa_studio_h: "💻 ল্যাপটপ কোডিং স্টুডিও",
      fa_studio_sub: "এক ক্লিকে এডিটর, এজেন্ট ও রিপো — ফ্রি-তেই পুরো ওয়ার্কফ্লো",
      fa_dir_h: "📚 সব টুলের ডিরেক্টরি", fa_dir_sub: "ডাটা free-ai.json থেকে — ফাইল বদলালেই সাইটে নতুন তথ্য",
      fa_search_ph: "🔍 টুল খুঁজুন…",
      fa_tips: "💡 <b>টিপস:</b> ফ্রি লিমিট প্রায়ই বদলায় — টুলে গিয়ে সর্বশেষ অফার দেখে নিন। এই অংশের ডাটা <b>free-ai.json</b> থেকে অটো-আপডেট হয় — শুধু ওই ফাইলটি বদলালেই সাইটে নতুন তথ্য আসবে।",
      auto_title: "AI Automation Hub", auto_sub: "SEO audit pipelines, autonomous code generation and video workflows — wired for n8n / Make.com webhooks",
      auto_seo: "SEO Audit Pipeline", auto_target: "Keyword or URL", auto_engine: "Engine", auto_comp: "Competitors to scrape",
      auto_hook: "n8n / Make.com webhook (optional)", auto_run: "Run SEO Audit", auto_send: "Send to n8n/Make", auto_save: "Save config",
      auto_code: "AI Dev Workspace · Code Generation", auto_model: "Model", auto_task: "Code task (autonomous)",
      auto_ep: "Backend endpoint", auto_gen: "Generate Code", auto_pipeline: "Local agent pipeline",
      auto_pipeline_d: "Aider / Aether configs live in <b>agent/</b> — <b>.aider.conf.yml</b>, <b>AGENTS.md</b>, <b>scripts/run-agent-pipeline.sh</b>. Endpoint boilerplate in <b>server/server.js</b>.",
      auto_vid: "Video Creation Automation", auto_vtopic: "Video topic", auto_vtpl: "Template / provider", auto_vjob: "Create Video Job",
      auto_trigger: "Trigger workflow",
      auto_trigger_d: "HeyGen / InVideo API placeholders via <b>POST /api/video-job</b> · n8n / Make listener at <b>POST /webhooks/n8n</b>.",
      auto_lead: "AI SEO Audit Form — Lead Pipeline",
      auto_lead_p: "Client submits a URL → simulated background fetch → structured JSON analysis → n8n drafts the email report.",
      auto_lurl: "Website URL *", auto_lname: "Lead name", auto_lemail: "Lead email",
      auto_lrun: "Run Audit & Draft Report", auto_lcopy: "Copy JSON", auto_int: "Integration files (repository)",
      st_title: "Smart Studio", st_sub: "Kanban board, focus timer and instant price quote — the daily-driver toolkit",
      st_kb: "Kanban Board", st_pomo: "Pomodoro Focus", st_start: "Start", st_reset: "Reset",
      st_pomo_note: "টাইমার চলাকালীন যেকোনো সেকশনে ঘুরে ঘুরে কাজ করুন — শেষ হলে জানিয়ে দেব।",
      st_quote: "Instant Price Quote", st_pages: "Pages", st_seo: "SEO setup (+$250)", st_rush: "Rush delivery (+40%)",
      st_wa: "WhatsApp-এ পাঠান", st_quote_note: "হিসাব: $১২০/পেজ + SEO $২৫০ + রাশ +৪০% — আনুমানিক বাজেট হিসেবে ব্যবহার করুন।",
      set_title: "Settings", set_sub: "Your data never leaves this device — back it up, tune appearance, install the app",
      set_look: "Appearance & accessibility", set_theme: "Theme", set_theme_btn: "Toggle", set_lang: "Language",
      set_motion: "Reduce motion", set_motion_d: "Turn off decorative animations and smooth scrolling",
      set_keys: "Keyboard shortcuts", set_keys_d: "Ctrl+K search · / quick find · Esc close", set_view: "View",
      set_data: "Data & backup", set_storage: "Local storage used", set_last: "Last backup", set_export: "Export",
      set_import_t: "Restore from backup", set_import_d: "Import a Polash AI OS JSON backup file",
      set_erase_t: "Erase local data", set_erase_d: "Delete every note, prompt and setting on this device", set_erase: "Erase",
      set_app: "App & status", set_install: "Install app", set_install_d: "Add Polash AI OS to your home screen — works offline",
      set_install_btn: "Install", set_online: "Connection", set_ver: "Version", set_links: "Links",
      set_privacy: "Privacy policy", set_privacy_d: "No data leaves your device",
      mail_subject: "Project enquiry", mail_hi: "Hi Polash,", mail_name: "Name", mail_type: "Project type", mail_brief: "Brief",
      chat_cleared: "Chat cleared.", copy_ok: "Email addresses copied.",
      app_note: "opens in a new tab",
      work_title: "Selected work", work_sub: "Real projects, real numbers — brief, what I did, what happened",
      pricing_title: "How we work", pricing_sub: "Clear packages, a simple process, no surprises", price_cta: "Start this",
      channels_title: "13 YouTube channels", channels_sub: "One connected system across regions and niches",
      resources_title: "Free resources", resources_sub: "Guides, learning platforms and freelance marketplaces I actually use",
      learn_pl: "Learn platforms", learn_fr: "Freelance platforms", learn_tools: "Teaching AI tools",
      boot_skip: "Click to skip", os_status: "System online", os_open: "Open for projects",
      blog_title: "Insights", blog_sub: "Short, practical notes on SEO, ads and building online", blog_count: "articles", read_more: "Read",
      designs_title: "12 designs", designs_sub: "Same site, twelve different skins — pick the one that feels like you",
      designs_shuffle: "Shuffle design", designs_hero: "See all 12 designs",
      prompts_title: "Prompt library", prompts_sub: "Copy a proven prompt, paste it into any AI tool, fill the {placeholders}", prompts_count: "prompts", copy: "Copy", copied: "Copied ✓"
    },
    bn: {
      brandSub: "ব্যক্তিগত AI OS",
      nav_start: "শুরু", nav_tools: "AI টুলস", nav_services: "সার্ভিস", nav_apps: "অ্যাপস",
      nav_work: "কাজ", nav_pricing: "দাম", nav_blog: "ইনসাইট",
      nav_time: "ওয়ার্ল্ড ঘড়ি", nav_grow: "শেখা ও বৃদ্ধি", nav_contact: "যোগাযোগ",
      eyebrow: "প্রজেক্টের জন্য খোলা · ঢাকা", eyebrow2: "আপনি প্রস্তুত হলেই শুরু",
      h1: '<a class="h1-link" href="#work">বানাও।</a> <a class="h1-link" href="#grow">শেখো।</a> <a class="h1-link" href="#pricing">আয় করো।</a> <a class="h1-link" href="#youtube"><span class="grad-text">বাড়াও।</span></a>',
      heroLead: "আমার সব কাজের জন্য এক শান্ত, দ্রুত AI ওয়ার্কস্পেস — ওয়েব প্রজেক্ট, ৫০০+ বাছাই করা AI টুলস, ফ্রিল্যান্সিং, শিক্ষা আর ১৩টি ইউটিউব চ্যানেল। সব এক জায়গায়, ঝামেলা ছাড়া।",
      cta_project: "প্রজেক্ট শুরু করুন", cta_tools: "AI টুলস দেখুন", cta_ask: "অ্যাসিস্ট্যান্টকে জিজ্ঞেস করুন",
      stat_years: "বছর ফ্রিল্যান্সিং", stat_projects: "সম্পন্ন প্রজেক্ট", stat_channels: "ইউটিউব চ্যানেল", stat_tools: "কিউরেটেড AI টুলস",
      asst_title: "পলাশ অ্যাসিস্ট্যান্ট", asst_status: "অনলাইন · স্মার্ট মোড",
      asst_placeholder: "যেকোনো প্রশ্ন লিখুন…", asst_send: "পাঠান",
      asst_hello: "হ্যালো! পলাশ, সার্ভিস, কাজ দেওয়া, AI টুলস, দাম, যোগাযোগ আর ঢাকার সময় নিয়ে আমি উত্তর দিতে পারি। নিচে বেছে নিন বা লিখুন।",
      sugg_who: "পলাশ কে?", sugg_services: "সার্ভিস", sugg_hire: "কিভাবে কাজ দেবো?", sugg_price: "দাম", sugg_tools: "সেরা AI টুলস", sugg_contact: "যোগাযোগ", sugg_work: "সাম্প্রতিক কাজ",
      start_title: "দ্রুত শুরু", start_sub: "সরাসরি আপনার দৈনন্দিন কাজে যান",
      start_link: "অন্য কিছু দরকার? →",
      act1_t: "AI অ্যাসিস্ট্যান্ট জিজ্ঞেস করুন", act2_t: "প্রজেক্ট বানান", act3_t: "নতুন প্রজেক্ট", act3_d: "২ মিনিটে ব্রিফ পাঠান",
      act4_t: "কিছু শিখুন", act4_d: "কোর্স · শিক্ষা · নলেজ ভল্ট", act5_t: "আমার কাজ দেখুন", act5_d: "সার্ভিস ও কেস স্টাডি",
      act6_t: "কানেক্টেড অ্যাপস", act6_d: "মেইল · ড্রাইভ · ডকস · ড্রপবক্স",
      tools_title: "AI টুলস হাব", tools_sub: "বাছাই করা টুলস — সার্চ ও ক্যাটাগরি সহ", tools_count: "টুল",
      tools_search_ph: "টুল খুঁজুন…", cat_all: "সব", free_tag: "ফ্রি প্ল্যান", open: "খুলুন",
      no_results: "কিছু মেলেনি। অন্য শব্দ দিয়ে চেষ্টা করুন।", services_title: "সার্ভিস", services_sub: "আপনার জন্য যা যা বানাতে ও বাড়াতে পারি",
      services_link: "কোটেশন নিন →",
      svc1_t: "ওয়েব ডেভেলপমেন্ট", svc1_d: "দ্রুত, রেসপন্সিভ ওয়েবসাইট, ল্যান্ডিং পেজ ও ওয়েব অ্যাপ।",
      svc2_t: "AI টুলস ও অটোমেশন", svc2_d: "কাস্টম AI ওয়ার্কফ্লো, বট ও সময় বাঁচানো অটোমেশন।",
      svc3_t: "SEO", svc3_d: "স্ট্র্যাটেজি, টেকনিক্যাল অডিট ও কিওয়ার্ড-ভিত্তিক কনটেন্ট।",
      svc4_t: "ডিজিটাল মার্কেটিং", svc4_d: "ক্যাম্পেইন, ফানেল এবং কী কাজ করছে তার পরিষ্কার রিপোর্ট।",
      svc5_t: "ইউটিউব গ্রোথ", svc5_d: "স্ক্রিপ্ট, প্ল্যানিং ও চ্যানেল গ্রোথের জন্য প্যাকেজিং।",
      svc6_t: "ভার্চুয়াল অ্যাসিস্ট্যান্স", svc6_d: "নির্ভরযোগ্য অ্যাডমিন, রিসার্চ ও ইনবক্স সাপোর্ট।",
      apps_title: "কানেক্টেড অ্যাপস", apps_sub: "এক ট্যাপে প্রতিটি অ্যাপ নতুন ট্যাবে খুলবে",
      app_mail: "মেইল", app_files: "ফাইল · শিটস", app_docs: "ডকুমেন্ট", app_share: "ফাইল শেয়ার", app_backup: "ব্যাকআপ",
      time_title: "ওয়ার্ল্ড ঘড়ি", time_sub: "ঢাকা ও আমার মার্কেটগুলোর এখনকার সময়", time_live: "লাইভ",
      home_base: "মূল ঠিকানা", same: "ঢাকার সমান সময়", vsDhaka: "ঢাকার তুলনায়",
      grow_title: "শেখা ও বৃদ্ধি", grow_sub: "শিক্ষা, কনটেন্ট ও জ্ঞান এক জায়গায়",
      grow1_t: "শিক্ষা", grow1_d: "শিক্ষার্থীদের জন্য লেসন, কুইজ ও স্লাইড।",
      grow2_t: "ইউটিউব নেটওয়ার্ক", grow2_d: "১৩টি চ্যানেল একটি সংযুক্ত সিস্টেমে চলে।",
      grow3_t: "নলেজ ভল্ট", grow3_d: "নোট, প্রম্পট ও সার্টিফিকেট, সবসময় হাতের কাছে।",
      contact_title: "চলুন একসাথে দারুণ কিছু বানাই",
      contact_sub: "প্রজেক্ট, পার্টনারশিপ বা ছোট প্রশ্ন — সাধারণত কয়েক ঘণ্টার মধ্যে উত্তর দিই।",
      re_1: "২০ মিনিটের ফ্রি ইন্ট্রো কল", re_2: "কাজ শুরুর আগে লিখিত কোটেশন", re_3: "নির্দিষ্ট পরিধি, স্পষ্ট ডেডলাইন",
      form_name: "আপনার নাম", form_name_ph: "যেমন: রহিম", form_type: "প্রজেক্টের ধরন",
      opt_web: "ওয়েবসাইট", opt_ai: "AI টুল / অটোমেশন", opt_seo: "SEO", opt_mkt: "ডিজিটাল মার্কেটিং", opt_yt: "ইউটিউব", opt_other: "অন্যান্য",
      form_msg: "প্রজেক্ট সম্পর্কে লিখুন", form_msg_ph: "লক্ষ্য, সময়সীমা, বাজেট…",
      form_send: "ইমেইল ড্রাফট খুলুন", form_wa: "হোয়াটসঅ্যাপে চ্যাট",
      form_fix: "নাম আর সংক্ষিপ্ত ব্রিফ লিখুন।",
      footer_rights: "সর্বস্বত্ব সংরক্ষিত।", to_top: "উপরে",
      palette_ph: "সেকশন, টুলস, অ্যাকশন খুঁজুন…", palette_hint: "↑↓ সরান · Enter খুলুন · Esc বন্ধ",
       act_lang: "ভাষা বদলান (English / বাংলা)", act_theme: "ডার্ক / লাইট থিম বদলান",
       set_ai_t: "লাইভ AI ব্যাকএন্ড", set_ai_d: "Cloudflare Worker প্রক্সি জুড়ুন — তাহলে অ্যাসিস্ট্যান্ট যেকোনো প্রশ্নের সত্যিকারের AI উত্তর দেবে (ফ্রি টিয়ার)", set_ai_cfg: "কনফিগার", set_ai_cfg_d: "Worker লিংক সেভ, টেস্ট বা মুছুন — AI কী কখনো ব্রাউজারে আসে না", set_ai_save: "সেভ", set_ai_test: "টেস্ট", set_ai_clear: "ক্লিয়ার",
      nav_prompts: "প্রম্পট", nav_designs: "ডিজাইন",
      nav_vault: "ভল্ট", nav_workspace: "ওয়ার্কস্পেস", nav_youtube: "ইউটিউব", nav_aifree: "ফ্রি AI",
      nav_automation: "অটোমেশন", nav_studio: "স্টুডিও", nav_settings: "সেটিংস",
      vault_title: "নলেজ ভল্ট", vault_sub: "আপনার দ্বিতীয় মস্তিষ্ক — নোট, পরীক্ষিত প্রম্পট ও সার্টিফিকেট, এই ডিভাইসেই সংরক্ষিত",
      vault_count: "আইটেম", vault_tab_notes: "নোট", vault_tab_prompts: "প্রম্পট", vault_tab_certs: "সার্টিফিকেট",
      vault_search_ph: "ভল্টে খুঁজুন…",
      ws_title: "প্লেবুক ওয়ার্কস্পেস", ws_sub: "যা সব বানাই, পাঠাই ও ব্যবহার করি — ছড়ানো ফাইলের বদলে একটি সুবিন্যস্ত সিস্টেম",
      ws_count: "কালেকশন", ws_term: "এজেন্ট টার্মিনাল — লাইভ সিস্টেম লগ",
      ws_chains: "এআই প্রম্পট লাইব্রেরি", ws_chains_sub: "দৈনিক কাজে ব্যবহারযোগ্য পুনরাবৃত্ত প্রম্পট চেইন",
      yt_title: "ইউটিউব ইকোসিস্টেম", yt_sub: "মিস্টিক গ্লোব ডকস — একটি ডকুমেন্টারি ব্র্যান্ড, ১৩টি চ্যানেলে প্রকাশ, প্রতিটি মার্কেটের জন্য আলাদা",
      yt_count: "চ্যানেল", yt_brand: "মিস্টিক গ্লোব ডকস নেটওয়ার্ক",
      yt_brand_p: "চ্যানেল কার্ড, অ্যানালিটিক্স, প্রোডাকশন ওয়ার্কফ্লো ও পুরো গবেষণা → প্রকাশ টুলচেইন — প্রতিটি হাবের জন্য একই পুনরাবৃত্ত পাইপলাইন।",
      yt_net: "চ্যানেল নেটওয়ার্ক", yt_net_sub: "প্রতিটি হাবের নিজের মার্কেট, ভাষা ও ফরম্যাট",
      yt_cal: "কনটেন্ট ক্যালেন্ডার", yt_cal_sub: "১৩টি হাবের আপলোড স্লট — এক ভিউয়ে গবেষণা → প্রকাশ", yt_cal_add: "স্লট যোগ",
      yt_flow: "কনটেন্ট ওয়ার্কফ্লো", yt_flow_sub: "প্রতিটি হাবের জন্য একই পুনরাবৃত্ত পাইপলাইন",
      yt_kit: "প্রোডাকশন টুলকিট", yt_kit_sub: "গবেষণা, স্ক্রিপ্ট, থাম্বনেল, ভিডিও, অডিও ও পাবলিশিং",
      fa_title: "ফ্রি AI হাব", fa_sub: "কোন ফ্রি AI কোন কাজে সেরা — সৎ তুলনামূলক রিপোর্ট, তারপর সব টুলের লাইভ ডিরেক্টরি",
      fa_count: "ফ্রি টুল", fa_report_h: "🧭 সৎ রিপোর্ট: কোন AI কোন কাজে সেরা?",
      fa_report_p: "সব কাজে সেরা বলে কিছু নেই — কাজ অনুযায়ী জয়ী বদলায়। <b>Arena Agent Mode</b>-এর শক্তি হলো আসল কাজ করে দেওয়া (ফাইল বানানো, কোড চালানো, APK বিল্ড, GitHub push)। নির্দিষ্ট কাজে নিচের ফ্রি টুলগুলো এগিয়ে থাকতে পারে:",
      fa_gen_h: "🤖 সাধারণ ফ্রি AI (চ্যাট / লেখা / রিসার্চ)", fa_agent_h: "🛠️ ফ্রি AI Agent (কোডিং — যারা নিজে কাজ করে)",
      fa_rec_h: "🎯 আমার পরামর্শ (আপনার জন্য)", fa_studio_h: "💻 ল্যাপটপ কোডিং স্টুডিও",
      fa_studio_sub: "এক ক্লিকে এডিটর, এজেন্ট ও রিপো — ফ্রি-তেই পুরো ওয়ার্কফ্লো",
      fa_dir_h: "📚 সব টুলের ডিরেক্টরি", fa_dir_sub: "ডাটা free-ai.json থেকে — ফাইল বদলালেই সাইটে নতুন তথ্য",
      fa_search_ph: "🔍 টুল খুঁজুন…",
      fa_tips: "💡 <b>টিপস:</b> ফ্রি লিমিট প্রায়ই বদলায় — টুলে গিয়ে সর্বশেষ অফার দেখে নিন। এই অংশের ডাটা <b>free-ai.json</b> থেকে অটো-আপডেট হয় — শুধু ওই ফাইলটি বদলালেই সাইটে নতুন তথ্য আসবে।",
      auto_title: "এআই অটোমেশন হাব", auto_sub: "এসইও অডিট পাইপলাইন, স্বয়ংক্রিয় কোড জেনারেশন ও ভিডিও ওয়ার্কফ্লো — n8n / Make.com ওয়েবহুকে সংযুক্ত",
      auto_seo: "এসইও অডিট পাইপলাইন", auto_target: "কীওয়ার্ড বা URL", auto_engine: "ইঞ্জিন", auto_comp: "স্ক্র্যাপ করার প্রতিযোগী",
      auto_hook: "n8n / Make.com ওয়েবহুক (ঐচ্ছিক)", auto_run: "এসইও অডিট চালান", auto_send: "n8n/Make-এ পাঠান", auto_save: "কনফিগ সেভ",
      auto_code: "এআই ডেভ ওয়ার্কস্পেস · কোড জেনারেশন", auto_model: "মডেল", auto_task: "কোড টাস্ক (স্বয়ংক্রিয়)",
      auto_ep: "ব্যাকএন্ড এন্ডপয়েন্ট", auto_gen: "কোড জেনারেট", auto_pipeline: "লোকাল এজেন্ট পাইপলাইন",
      auto_pipeline_d: "Aider / Aether কনফিগ <b>agent/</b> ফোল্ডারে — <b>.aider.conf.yml</b>, <b>AGENTS.md</b>, <b>scripts/run-agent-pipeline.sh</b>। এন্ডপয়েন্ট বয়লারপ্লেট <b>server/server.js</b>-এ।",
      auto_vid: "ভিডিও ক্রিয়েশন অটোমেশন", auto_vtopic: "ভিডিও টপিক", auto_vtpl: "টেমপ্লেট / প্রোভাইডার", auto_vjob: "ভিডিও জব তৈরি",
      auto_trigger: "ওয়ার্কফ্লো ট্রিগার",
      auto_trigger_d: "HeyGen / InVideo API প্লেসহোল্ডার <b>POST /api/video-job</b> · n8n / Make লিসেনার <b>POST /webhooks/n8n</b>।",
      auto_lead: "এআই এসইও অডিট ফর্ম — লিড পাইপলাইন",
      auto_lead_p: "ক্লায়েন্ট URL দিলে → সিমুলেটেড ব্যাকগ্রাউন্ড ফেচ → স্ট্রাকচারড JSON বিশ্লেষণ → n8n ইমেইল রিপোর্ট খসড়া করে।",
      auto_lurl: "ওয়েবসাইট URL *", auto_lname: "লিডের নাম", auto_lemail: "লিডের ইমেইল",
      auto_lrun: "অডিট চালিয়ে রিপোর্ট খসড়া", auto_lcopy: "JSON কপি", auto_int: "ইন্টিগ্রেশন ফাইল (রিপোজিটরি)",
      st_title: "স্মার্ট স্টুডিও", st_sub: "কানবান বোর্ড, ফোকাস টাইমার ও তাৎক্ষণিক দামের হিসাব — দৈনিক টুলকিট",
      st_kb: "কানবান বোর্ড", st_pomo: "পোমোডোরো ফোকাস", st_start: "শুরু", st_reset: "রিসেট",
      st_pomo_note: "টাইমার চলাকালীন যেকোনো সেকশনে ঘুরে ঘুরে কাজ করুন — শেষ হলে জানিয়ে দেব।",
      st_quote: "তাৎক্ষণিক দামের হিসাব", st_pages: "পেজ", st_seo: "এসইও সেটআপ (+$২৫০)", st_rush: "রাশ ডেলিভারি (+৪০%)",
      st_wa: "WhatsApp-এ পাঠান", st_quote_note: "হিসাব: $১২০/পেজ + SEO $২৫০ + রাশ +৪০% — আনুমানিক বাজেট হিসেবে ব্যবহার করুন।",
      set_title: "সেটিংস", set_sub: "আপনার ডাটা এই ডিভাইস ছাড়ে না — ব্যাকআপ নিন, চেহারা ঠিক করুন, অ্যাপ ইনস্টল করুন",
      set_look: "চেহারা ও অ্যাকসেসিবিলিটি", set_theme: "থিম", set_theme_btn: "বদলান", set_lang: "ভাষা",
      set_motion: "মোশন কমান", set_motion_d: "সাজানো অ্যানিমেশন ও মসৃণ স্ক্রল বন্ধ করুন",
      set_keys: "কীবোর্ড শর্টকাট", set_keys_d: "Ctrl+K সার্চ · / কুইক ফাইন্ড · Esc বন্ধ", set_view: "দেখুন",
      set_data: "ডাটা ও ব্যাকআপ", set_storage: "লোকাল স্টোরেজ ব্যবহার", set_last: "সর্বশেষ ব্যাকআপ", set_export: "এক্সপোর্ট",
      set_import_t: "ব্যাকআপ থেকে ফিরুন", set_import_d: "Polash AI OS JSON ব্যাকআপ ফাইল ইমপোর্ট করুন",
      set_erase_t: "লোকাল ডাটা মুছুন", set_erase_d: "এই ডিভাইসের সব নোট, প্রম্পট ও সেটিং মুছে ফেলুন", set_erase: "মুছুন",
      set_app: "অ্যাপ ও স্ট্যাটাস", set_install: "অ্যাপ ইনস্টল", set_install_d: "হোম স্ক্রিনে যোগ করুন — অফলাইনেও চলবে",
      set_install_btn: "ইনস্টল", set_online: "সংযোগ", set_ver: "ভার্সন", set_links: "লিংক",
      set_privacy: "প্রাইভেসি পলিসি", set_privacy_d: "ডাটা কোথাও যায় না",
      mail_subject: "প্রজেক্ট অনুসন্ধান", mail_hi: "হ্যালো পলাশ,", mail_name: "নাম", mail_type: "প্রজেক্টের ধরন", mail_brief: "ব্রিফ",
      chat_cleared: "চ্যাট পরিষ্কার হয়েছে।", copy_ok: "ইমেইল কপি হয়েছে।",
      app_note: "নতুন ট্যাবে খুলবে",
      work_title: "নির্বাচিত কাজ", work_sub: "আসল প্রজেক্ট, আসল সংখ্যা — ব্রিফ, কী করেছি, ফলাফল",
      pricing_title: "কীভাবে কাজ করি", pricing_sub: "স্পষ্ট প্যাকেজ, সহজ প্রসেস, কোনো লুকানো খরচ নেই", price_cta: "এটা শুরু করুন",
      channels_title: "১৩টি ইউটিউব চ্যানেল", channels_sub: "বিভিন্ন অঞ্চল ও নিশে এক সংযুক্ত সিস্টেম",
      resources_title: "ফ্রি রিসোর্স", resources_sub: "গাইড, শেখার প্ল্যাটফর্ম আর ফ্রিল্যান্স মার্কেটপ্লেস",
      learn_pl: "শেখার প্ল্যাটফর্ম", learn_fr: "ফ্রিল্যান্স প্ল্যাটফর্ম", learn_tools: "শিক্ষার AI টুলস",
      boot_skip: "বাদ দিতে ক্লিক করুন", os_status: "সিস্টেম চালু", os_open: "প্রজেক্টের জন্য খোলা",
      blog_title: "ইনসাইট", blog_sub: "SEO, বিজ্ঞাপন ও অনলাইন নিয়ে ছোট ব্যবহারিক নোট", blog_count: "আর্টিকেল", read_more: "পড়ুন",
      designs_title: "১২টি ডিজাইন", designs_sub: "একই সাইট, বারোটি আলাদা চেহারা — যেটা আপনার মনে ধরে সেটাই বেছে নিন",
      designs_shuffle: "ডিজাইন বদলান", designs_hero: "১২টি ডিজাইন দেখুন",
      prompts_title: "প্রম্পট লাইব্রেরি", prompts_sub: "রেডি প্রম্পট কপি করুন, যেকোনো AI-তে পেস্ট করুন, {বন্ধনী} পূরণ করুন", prompts_count: "প্রম্পট", copy: "কপি", copied: "কপি হয়েছে ✓"
    }
  };

  /* ---------------- Data ---------------- */
  var CONTENT = (function () {
    var el = document.getElementById("paoContent");
    if (el) { try { return JSON.parse(el.textContent); } catch (e) {} }
    return window.PAO_CONTENT || { tools: [], prompts: [] };
  })();
  var TOOLS = CONTENT.tools.map(function (x) {
    return {
      name: x.n, url: x.url, cat: x.cat, catBn: x.cat_bn,
      desc: x.d || x.free || "", free: true,
      freeNote: x.free, best: x.best
    };
  });
  var PROMPTS = CONTENT.prompts || [];
  var CAT_ORDER = ["general", "research", "agent", "SEO", "Marketing", "Coding", "Teaching", "YouTube", "Writing", "Research"];
  var CATS = [];
  CAT_ORDER.forEach(function (c) { if (TOOLS.some(function (t) { return t.cat === c; }) && CATS.indexOf(c) === -1) CATS.push(c); });
  var CAT_LABEL = { general: "Chat", research: "Research", agent: "Coding agents", SEO: "SEO", Marketing: "Marketing",
                    Coding: "Coding", Teaching: "Teaching", YouTube: "YouTube", Writing: "Writing", Research: "Research" };
  function catLabel(c) { return CAT_LABEL[c] || c; }
  var CITIES = [
    { en: "Dhaka", bn: "ঢাকা", tz: "Asia/Dhaka", flag: "🇧🇩", home: true },
    { en: "Kuwait", bn: "কুয়েত", tz: "Asia/Kuwait", flag: "🇰🇼" },
    { en: "Qatar", bn: "কাতার", tz: "Asia/Qatar", flag: "🇶🇦" },
    { en: "Saudi Arabia", bn: "সৌদি আরব", tz: "Asia/Riyadh", flag: "🇸🇦" },
    { en: "Spain", bn: "স্পেন", tz: "Europe/Madrid", flag: "🇪🇸" },
    { en: "Switzerland", bn: "সুইজারল্যান্ড", tz: "Europe/Zurich", flag: "🇨🇭" },
    { en: "China", bn: "চীন", tz: "Asia/Shanghai", flag: "🇨🇳" },
    { en: "New York", bn: "নিউইয়র্ক", tz: "America/New_York", flag: "🇺🇸" }
  ];

  var lang = store("pao-lang") === "bn" ? "bn" : "en";
  var theme = store("pao-theme") === "light" ? "light" : "dark";
  var activeCat = "All";

  function t(k) {
    var d = I18N[lang] || I18N.en;
    return d[k] != null ? d[k] : (I18N.en[k] != null ? I18N.en[k] : k);
  }

  /* ---------------- Toast ---------------- */
  var toastEl = $("#toast"), toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 2200);
  }

  /* ---------------- Language ---------------- */
  function applyLang() {
    root.lang = lang;
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$("[data-i18n-html]").forEach(function (el) { el.innerHTML = t(el.getAttribute("data-i18n-html")); });
    $$("[data-i18n-ph]").forEach(function (el) { el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph"))); });
    var lb = $("#langBtn");
    if (lb) lb.textContent = lang === "bn" ? "English" : "বাংলা";
    renderFilters();
    renderTools();
    renderPromptFilters();
    renderPrompts();
    renderWork();
    renderPricing();
    renderChannels();
    renderGuides();
    renderBlog();
    renderClocks();
    renderVault();
    renderWs();
    renderYt();
    renderFa();
    renderKb();
    renderSet();
    tickHeroClock();
    if (!chatStarted) botSay("asst_hello");
  }
  $("#langBtn").addEventListener("click", function () {
    lang = lang === "bn" ? "en" : "bn";
    store("pao-lang", lang);
    applyLang();
  });

  /* ---------------- Theme ---------------- */
  function applyTheme() {
    root.setAttribute("data-theme", theme);
    var ico = $("#themeIco");
    if (ico) ico.textContent = theme === "light" ? "🌙" : "☀";
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f4f6fb" : "#0a0f1e");
  }
  $("#themeBtn").addEventListener("click", function () {
    themeTouched = true;
    theme = theme === "light" ? "dark" : "light";
    store("pao-theme", theme);
    applyTheme();
    toast(theme === "light" ? "Light mode" : "Dark mode");
  });

  /* ---------------- Mobile menu ---------------- */
  var nav = $("#nav"), menuBtn = $("#menuBtn");
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.textContent = open ? "✕" : "☰";
  });
  $$("#nav a").forEach(function (a) {
    a.addEventListener("click", function () {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.textContent = "☰";
    });
  });

  /* ---------------- Scroll chrome ---------------- */
  var topbar = $("#topbar"), progress = $("#progress");
  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    if (topbar) topbar.classList.toggle("scrolled", y > 8);
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  $("#toTop").addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* active nav link while scrolling */
  var sections = $$("main section[id]");
  if ("IntersectionObserver" in window && sections.length) {
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id;
        $$("#nav a").forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === "#" + id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { navIO.observe(s); });
  }

  /* ---------------- Tools hub ---------------- */
  function renderFilters() {
    var html = ['<button type="button" class="chip' + (activeCat === "All" ? " active" : "") + '" data-cat="All">' + esc(t("cat_all")) + "</button>"];
    CATS.forEach(function (c) {
      var n = TOOLS.filter(function (x) { return x.cat === c; }).length;
      html.push('<button type="button" class="chip' + (activeCat === c ? " active" : "") + '" data-cat="' + c + '">' + esc(catLabel(c)) + ' <span style="opacity:.55">' + n + "</span></button>");
    });
    $("#filters").innerHTML = html.join("");
  }
  $("#filters").addEventListener("click", function (e) {
    var b = e.target.closest("[data-cat]");
    if (!b) return;
    activeCat = b.getAttribute("data-cat");
    renderFilters();
    renderTools();
  });

  function filteredTools() {
    var q = ($("#toolSearch").value || "").trim().toLowerCase();
    return TOOLS.filter(function (x) {
      if (activeCat !== "All" && x.cat !== activeCat) return false;
      if (!q) return true;
      return (x.name + " " + x.cat + " " + x.desc + " " + (x.best || "")).toLowerCase().indexOf(q) !== -1;
    });
  }

  function renderTools() {
    var list = filteredTools();
    $("#toolGrid").innerHTML = list.map(function (x) {
      return '<article class="tool card reveal in">' +
        '<div class="tool-top"><h3>' + esc(x.name) + "</h3>" +
        (x.free ? '<span class="tag free">' + esc(t("free_tag")) + "</span>" : '<span class="tag">' + esc(catLabel(x.cat)) + "</span>") + "</div>" +
        "<p>" + esc(lang === "bn" ? (x.desc || x.freeNote || "") : (x.freeNote || x.desc || "")) + "</p>" +
        (x.best && lang === "bn" ? '<p class="tool-best">★ ' + esc(x.best) + "</p>" : "") +
        '<div class="tool-foot"><span>' + esc(catLabel(x.cat)) + "</span>" +
        '<a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(t("open")) + " ↗</a></div>" +
        "</article>";
    }).join("");
    var emptyEl = $("#toolEmpty");
    emptyEl.hidden = list.length > 0;
    emptyEl.textContent = t("no_results");
    var c = $("#toolCount");
    if (c) c.textContent = list.length;
  }
  $("#toolSearch").addEventListener("input", renderTools);



  /* =================================================================
     Ported content: work, pricing, channels, guides, links, blog
     ================================================================= */
  var CASES = CONTENT.cases || [], PRICING = CONTENT.pricing || [], PROCESS = CONTENT.process || [];
  var REVIEWS = CONTENT.reviews || [], CHANNELS = CONTENT.channels || [], GUIDES = CONTENT.guides || [];
  var BLOG = CONTENT.blog || [], LEARN = CONTENT.learn || { platforms: [], groups: [], freelance: [] };

  function setHTML(sel, html) { var el = $(sel); if (el) el.innerHTML = html; }

  function renderWork() {
    setHTML("#caseGrid", CASES.map(function (c, i) {
      return '<article class="case card reveal in">' +
        '<span class="case-tag">' + esc(c.tag || "") + "</span>" +
        "<h3>" + esc(c.t) + "</h3>" +
        (c.client ? '<p class="case-client">' + esc(c.client) + "</p>" : "") +
        (c.problem ? '<p class="case-p">' + esc(c.problem) + "</p>" : "") +
        (c.did && c.did.length ? '<ul class="case-list">' + c.did.slice(0, 4).map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>" : "") +
        (c.result ? '<p class="case-result">✓ ' + esc(c.result) + "</p>" : "") +
        "</article>";
    }).join(""));

    setHTML("#reviewGrid", REVIEWS.map(function (r) {
      return '<figure class="review card reveal in"><blockquote>“' + esc(r.q) + '”</blockquote>' +
        '<figcaption><strong>' + esc(r.n) + "</strong><span>" + esc(r.m || "") + (r.p ? " · " + esc(r.p) : "") + "</span></figcaption></figure>";
    }).join(""));
  }

  function renderPricing() {
    setHTML("#priceGrid", PRICING.map(function (p, i) {
      return '<article class="price card reveal in' + (i === 1 ? " feat" : "") + '">' +
        "<h3>" + esc(p.t) + '</h3><div class="price-tag">' + esc(p.p) + "</div>" +
        "<p>" + esc(p.d) + "</p>" +
        (p.f ? '<ul class="price-list">' + p.f.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" : "") +
        '<a class="btn btn-ghost btn-sm" href="#contact">' + esc(t("price_cta")) + "</a></article>";
    }).join(""));
    setHTML("#processList", PROCESS.map(function (p, i) {
      return '<li class="step card reveal in"><span class="step-n">' + (i + 1) + "</span>" +
        "<div><strong>" + esc(p.t) + "</strong><p>" + esc(p.d) + "</p></div></li>";
    }).join(""));
  }

  function renderChannels() {
    setHTML("#ytGrid", CHANNELS.map(function (c) {
      return '<article class="yt card reveal in">' +
        '<div class="yt-top"><span class="yt-flag">' + (c.flag || "▶") + "</span>" +
        '<span class="yt-region">' + esc(c.region || "") + "</span></div>" +
        "<h4>" + esc(c.name) + "</h4>" +
        '<p class="yt-niche">' + esc(c.niche || "") + "</p>" +
        '<div class="yt-stats"><span><b>' + esc(c.subs || "—") + "</b> subs</span>" +
        "<span><b>" + esc(c.videos || "—") + "</b> videos</span>" +
        "<span><b>" + esc(c.views || "—") + "</b> views</span></div></article>";
    }).join(""));
  }

  function renderGuides() {
    setHTML("#guideGrid", GUIDES.map(function (g) {
      return '<details class="guide card reveal in"><summary><strong>' + esc(g.t) + "</strong><span>" + esc(g.s || "") + "</span></summary>" +
        (g.steps ? "<ol>" + g.steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol>" : "") + "</details>";
    }).join(""));

    var links = function (arr) {
      return (arr || []).map(function (x) {
        return '<a href="' + esc(x.u) + '" target="_blank" rel="noopener"><span>' + esc(x.n) + "</span>" +
          (x.d ? "<small>" + esc(x.d) + "</small>" : "") + "</a>";
      }).join("");
    };
    setHTML("#learnList", links(LEARN.platforms));
    setHTML("#freeList", links(LEARN.freelance));
    setHTML("#teachList", (LEARN.groups || []).map(function (g) {
      return '<div class="teach-group"><b>' + esc(g.t) + "</b><span>" + (g.tools || []).map(esc).join(" · ") + "</span></div>";
    }).join(""));
  }

  function renderBlog() {
    setHTML("#blogGrid", BLOG.map(function (post) {
      return '<article class="post card reveal in"><div class="post-top"><span class="tag">' + esc(post.tag || "Note") + "</span>" +
        '<span class="post-date">' + esc(post.date || "") + " · " + esc(String(post.mins || 3)) + " min</span></div>" +
        "<h3>" + esc(post.t) + "</h3><p>" + esc(post.ex || "") + "</p>" +
        '<button type="button" class="read-more" data-post="' + esc(post.id) + '">' + esc(t("read_more")) + " →</button></article>";
    }).join(""));
    var c = $("#blogCount"); if (c) c.textContent = BLOG.length;
  }

  var blogGrid = $("#blogGrid");
  if (blogGrid) {
    blogGrid.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-post]");
      if (!btn) return;
      var post = BLOG.filter(function (p) { return p.id === btn.getAttribute("data-post"); })[0];
      if (post) openPost(post);
    });
  }
  function openPost(post) {
    var box = document.createElement("div");
    box.className = "reader";
    box.innerHTML = '<div class="reader-box card"><button type="button" class="icon-btn ghost-mini reader-x" aria-label="Close">✕</button>' +
      '<div class="reader-head"><span class="tag">' + esc(post.tag || "Note") + '</span><span class="post-date">' + esc(post.date || "") + "</span></div>" +
      "<h2>" + esc(post.t) + "</h2>" + (post.body || "<p>" + esc(post.ex || "") + "</p>") + "</div>";
    document.body.appendChild(box);
    document.documentElement.style.overflow = "hidden";
    function close() { box.remove(); document.documentElement.style.overflow = ""; }
    box.addEventListener("click", function (e) { if (e.target === box || e.target.classList.contains("reader-x")) close(); });
    document.addEventListener("keydown", function esc2(e) { if (e.key === "Escape") { close(); document.removeEventListener("keydown", esc2); } });
  }

  /* ---------------- Prompt library ---------------- */
  var promptCat = "All";
  var PCATS = [];
  PROMPTS.forEach(function (p) { if (PCATS.indexOf(p.cat) === -1) PCATS.push(p.cat); });

  function renderPromptFilters() {
    var box = $("#promptFilters");
    if (!box) return;
    var html = ['<button type="button" class="chip' + (promptCat === "All" ? " active" : "") + '" data-pcat="All">' + esc(t("cat_all")) + "</button>"];
    PCATS.forEach(function (c) {
      var n = PROMPTS.filter(function (p) { return p.cat === c; }).length;
      html.push('<button type="button" class="chip' + (promptCat === c ? " active" : "") + '" data-pcat="' + esc(c) + '">' + esc(catLabel(c)) + ' <span style="opacity:.55">' + n + "</span></button>");
    });
    box.innerHTML = html.join("");
  }

  function renderPrompts() {
    var grid = $("#promptGrid");
    if (!grid) return;
    var list = PROMPTS.filter(function (p) { return promptCat === "All" || p.cat === promptCat; });
    grid.innerHTML = list.map(function (p, i) {
      return '<article class="prompt card reveal in">' +
        '<div class="prompt-top"><span class="tag">' + esc(catLabel(p.cat)) + "</span>" +
        '<button type="button" class="copy-btn" data-copy="' + i + '">' + esc(t("copy")) + "</button></div>" +
        "<h3>" + esc(p.title) + "</h3>" +
        '<pre class="prompt-body">' + esc(p.body) + "</pre></article>";
    }).join("");
    var c = $("#promptCount");
    if (c) c.textContent = list.length;
  }

  var promptFilters = $("#promptFilters");
  if (promptFilters) {
    promptFilters.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-pcat]");
      if (!btn) return;
      promptCat = btn.getAttribute("data-pcat");
      renderPromptFilters();
      renderPrompts();
    });
  }
  var promptGrid = $("#promptGrid");
  if (promptGrid) {
    promptGrid.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-copy]");
      if (!btn) return;
      var list = PROMPTS.filter(function (p) { return promptCat === "All" || p.cat === promptCat; });
      var item = list[+btn.getAttribute("data-copy")];
      if (!item) return;
      var done = function () { btn.textContent = t("copied"); setTimeout(function () { btn.textContent = t("copy"); }, 1600); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(item.body).then(done, function () { fallbackCopy(item.body); done(); });
      } else { fallbackCopy(item.body); done(); }
    });
  }
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }

  /* ---------------- Clocks ---------------- */
  function tzOffsetMin(tz, date) {
    var p = {};
    new Intl.DateTimeFormat("en-US", {
      timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", second: "2-digit"
    }).formatToParts(date).forEach(function (x) { p[x.type] = x.value; });
    var asUTC = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
    var base = date.getTime() - date.getMilliseconds();
    return Math.round((asUTC - base) / 60000);
  }

  function renderClocks() {
    var box = $("#clocks");
    if (!box) return;
    var now = new Date();
    var dhakaOff = tzOffsetMin("Asia/Dhaka", now);
    var locale = lang === "bn" ? "bn-BD" : "en-GB";
    box.innerHTML = CITIES.map(function (c) {
      var parts = new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: c.tz }).formatToParts(now);
      var hh = "00", mm = "00", day = "";
      parts.forEach(function (p) { if (p.type === "hour") hh = p.value; if (p.type === "minute") mm = p.value; });
      day = new Intl.DateTimeFormat(locale, { weekday: "short", timeZone: c.tz }).format(now);
      var diffH = (tzOffsetMin(c.tz, now) - dhakaOff) / 60;
      var label;
      if (c.home) label = "GMT+6";
      else if (diffH === 0) label = t("same");
      else label = (diffH > 0 ? "+" : "−") + Math.abs(diffH) + "h " + t("vsDhaka");
      return '<article class="clock card">' +
        '<div class="clock-top"><span>' + esc(lang === "bn" ? c.bn : c.en) + '</span><span class="clock-flag" aria-hidden="true">' + c.flag + "</span></div>" +
        '<div class="clock-time">' + esc(hh) + ":" + esc(mm) + "<small>" + esc(day) + "</small></div>" +
        '<div class="clock-diff">' + (c.home ? '<span class="home-badge">' + esc(t("home_base")) + "</span> " : "") + esc(label) + "</div>" +
        "</article>";
    }).join("");
  }
  renderClocks();
  setInterval(renderClocks, 15000);

  function tickHeroClock() {
    var el = $("#heroClock");
    if (!el) return;
    var locale = lang === "bn" ? "bn-BD" : "en-GB";
    el.textContent = new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Dhaka" }).format(new Date()) + " Dhaka";
  }
  tickHeroClock();
  setInterval(tickHeroClock, 20000);

  /* ---------------- Reveal + counters ---------------- */
  function countUp(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var suffix = el.getAttribute("data-suffix") || "";
    var start = null, dur = 1300;
    function step(ts) {
      if (start === null) start = ts;
      var k = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(target * eased).toLocaleString("en-US") + suffix;
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        io.unobserve(en.target);
      });
    }, { threshold: 0.1 });
    $$(".reveal").forEach(function (el) { io.observe(el); });

    var statsRow = $(".stats");
    if (statsRow) {
      var statsIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { $$(".count").forEach(countUp); statsIO.disconnect(); }
        });
      }, { threshold: 0.35 });
      statsIO.observe(statsRow);
    }
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("in"); });
    $$(".count").forEach(countUp);
  }

  /* ---------------- Assistant ---------------- */
  var chatStarted = false;
  var chat = $("#chat");

  function addMsg(role, html) {
    var d = document.createElement("div");
    d.className = "msg " + role;
    d.innerHTML = html;
    chat.appendChild(d);
    chat.scrollTop = chat.scrollHeight;
    return d;
  }
  function botSay(key) {
    chatStarted = true;
    addMsg("bot", esc(t(key)));
  }

  var ANSWERS = {
    who: {
      en: "Monjurul Islam Polash is a digital marketer, SEO specialist, web developer, virtual assistant and YouTube teacher based in Dhaka, Bangladesh — 5+ years freelancing, 500+ projects delivered.",
      bn: "মনজুরুল ইসলাম পলাশ — ঢাকা-ভিত্তিক ডিজিটাল মার্কেটার, SEO বিশেষজ্ঞ, ওয়েব ডেভেলপার, ভার্চুয়াল অ্যাসিস্ট্যান্ট ও ইউটিউব শিক্ষক। ৫+ বছরের ফ্রিল্যান্সিং, ৫০০+ প্রজেক্ট সম্পন্ন।"
    },
    services: {
      en: "Services: web development, AI tools & automation, SEO, digital marketing, YouTube growth and virtual assistance. Scroll to the Services section for the full list.",
      bn: "সার্ভিস: ওয়েব ডেভেলপমেন্ট, AI টুলস ও অটোমেশন, SEO, ডিজিটাল মার্কেটিং, ইউটিউব গ্রোথ এবং ভার্চুয়াল অ্যাসিস্ট্যান্স। পুরো তালিকা Services সেকশনে।"
    },
    hire: {
      en: "To hire: fill the short brief in the contact form (it opens a ready email draft), or message on WhatsApp. Replies usually arrive within a few hours.",
      bn: "কাজ দিতে: কন্টাক্ট ফর্মে সংক্ষিপ্ত ব্রিফ লিখুন (ইমেইল ড্রাফট নিজে থেকেই তৈরি হবে), অথবা হোয়াটসঅ্যাপে মেসেজ দিন। সাধারণত কয়েক ঘণ্টায় উত্তর আসে।"
    },
    price: {
      en: "Three ways to work: Quick task from $100, Monthly partner from $500/month, Full project from $700. Scope and price are agreed before anything starts.",
      bn: "তিনটি প্যাকেজ: কুইক টাস্ক $১০০ থেকে, মান্থলি পার্টনার $৫০০/মাস থেকে, ফুল প্রজেক্ট $৭০০ থেকে। কাজ শুরুর আগেই পরিধি ও দাম ঠিক হয়ে যায়।"
    },
    work: {
      en: "Recent work: a full SEO strategy for “Ajwa dates price in KSA” (Delights Oasis, Saudi Arabia) — technical audit, on-page, off-page and local SEO; and on-page SEO audits for three websites (10spotusa.com, jashimuddinpoly.edu.bd, jashimuddinnmats.com).",
      bn: "সাম্প্রতিক কাজ: “Ajwa dates price in KSA” কীওয়ার্ডে সম্পূর্ণ SEO স্ট্র্যাটেজি (Delights Oasis, সৌদি আরব) — টেকনিক্যাল অডিট, অন-পেজ, অফ-পেজ ও লোকাল SEO; এবং তিনটি ওয়েবসাইটের অন-পেজ SEO অডিট (10spotusa.com, jashimuddinpoly.edu.bd, jashimuddinnmats.com)।"
    },
    tools: {
      en: "Start in the AI Tools hub: search by name or pick a category. Tools marked “Free tier” can be tried at no cost. Popular picks: ChatGPT, Claude, Cursor, Lovable and Canva.",
      bn: "AI টুলস হাবে গিয়ে নাম দিয়ে খুঁজুন বা ক্যাটাগরি বেছে নিন। “ফ্রি প্ল্যান” লেখা টুলস বিনা খরচে চেষ্টা করা যায়। জনপ্রিয়: ChatGPT, Claude, Cursor, Lovable, Canva।"
    },
    contact: {
      en: "Email Polash@programmer.net · WhatsApp +880 1723-328481. You can also use the contact form at the bottom of this page.",
      bn: "ইমেইল Polash@programmer.net · হোয়াটসঅ্যাপ +880 1723-328481। পেজের নিচের কন্টাক্ট ফর্মও ব্যবহার করতে পারেন।"
    },
    youtube: {
      en: "Polash runs 13 YouTube channels across the USA, UK, Japan, Germany, Spain, Switzerland, Netherlands, Norway, UAE, Australia, Canada and Bangladesh — 100%+ combined audience, run as one pipeline. Details in the Learn & Grow section.",
      bn: "পলাশের ১৩টি ইউটিউব চ্যানেল আছে — যুক্তরাষ্ট্র, যুক্তরাজ্য, জাপান, জার্মানি, স্পেন, সুইজারল্যান্ড, নেদারল্যান্ডস, নরওয়ে, আমিরাত, অস্ট্রেলিয়া, কানাডা ও বাংলাদেশে। সব একটি পাইপলাইনে চলে। বিস্তারিত Learn & Grow সেকশনে।"
    },
    fallback: {
      en: "I can help with: who Polash is, services, hiring, pricing, AI tools, contact and the time in Dhaka. Try a quick topic above.",
      bn: "আমি সাহায্য করতে পারি: পলাশ কে, সার্ভিস, কাজ দেওয়া, দাম, AI টুলস, যোগাযোগ আর ঢাকার সময়। উপরের যেকোনো বিষয় বেছে নিন।"
    }
  };

  var INTENTS = [
    { id: "time", re: /\b(time|clock|hour|now)\b|সময়|ঘড়ি|কয়টা|টাইম/i },
    { id: "price", re: /\b(price|prices|cost|rate|rates|quote|budget|charge|fee)\b|dam|দাম|মূল্য|খরচ|টাকা|কত/i },
    { id: "hire", re: /\b(hire|order|brief|start|project|how to|kaj|kivabe|ki vabe|kaj dibo)\b|কাজ দিত|কাজ দেব|নিয়োগ|প্রজেক্ট|কিভাবে|কীভাবে/i },
    { id: "contact", re: /\b(contact|email|mail|whatsapp|phone|call|number|reach)\b|যোগাযোগ|ফোন|নম্বর|মেইল|কন্টাক্ট|হোয়াটসঅ্যাপ/i },
    { id: "tools", re: /\b(tool|tools|ai|chatgpt|claude|gemini|cursor|app|apps)\b|টুল|এআই/i },
    { id: "work", re: /\b(work|portfolio|case|cases|project done|client|result|proof)\b|কাজের নমুনা|পোর্টফোলিও|কেস|গ্রাহক|ফলাফল|প্রমাণ/i },
    { id: "youtube", re: /\b(youtube|channel|channels|video|learn|teach|course)\b|ইউটিউব|চ্যানেল|ভিডিও|শেখ|শিক্ষ|কোর্স/i },
    { id: "services", re: /\b(service|services|seo|web|website|marketing|offer)\b|সার্ভিস|সেবা|ওয়েব|মার্কেটিং|এসইও/i },
    { id: "who", re: /\b(who|about|polash|monjurul)\b|কে\b|পলাশ|পরিচয়/i }
  ];

  function detectIntent(text) {
    for (var i = 0; i < INTENTS.length; i++) if (INTENTS[i].re.test(text)) return INTENTS[i].id;
    return "fallback";
  }
  function answerFor(id) {
    if (id === "time") {
      var locale = lang === "bn" ? "bn-BD" : "en-GB";
      var time = new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Dhaka" }).format(new Date());
      return lang === "bn" ? "এখন ঢাকায় সময় " + time + " (GMT+6)।" : "It is " + time + " in Dhaka right now (GMT+6).";
    }
    var a = ANSWERS[id] || ANSWERS.fallback;
    return a[lang] || a.en;
  }
  /* ---- Live AI backend (Cloudflare Worker proxy) ---- */
  function aiUrl() { try { return (localStorage.getItem("paos:aiBackend") || "").trim(); } catch (e) { return ""; } }
  var chatHist = [];
  function aiHist(role, text) { chatHist.push({ role: role, content: text }); if (chatHist.length > 8) chatHist = chatHist.slice(-8); }
  function setAsstStatus() {
    var el = document.querySelector('[data-i18n="asst_status"]');
    if (el) el.textContent = aiUrl() ? (lang === "bn" ? "লাইভ AI · Cloudflare" : "Live AI · Cloudflare") : (lang === "bn" ? "অনলাইন · লোকাল মোড" : "Online · local mode");
  }
  function askSmart(clean, typing, id) {
    var ctrl = new AbortController();
    var to = setTimeout(function () { ctrl.abort(); }, 25000);
    fetch(aiUrl().replace(/\/+$/, "") + "/chat", {
      method: "POST", signal: ctrl.signal,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: clean, lang: lang, history: chatHist })
    }).then(function (r) { return r.ok ? r.json() : Promise.reject(new Error("HTTP " + r.status)); })
      .then(function (d) {
        clearTimeout(to);
        var reply = String((d && d.reply) || "").trim();
        if (!reply) throw new Error("empty");
        typing.remove();
        addMsg("bot", esc(reply).replace(/\n/g, "<br>"));
        aiHist("assistant", reply);
      })
      .catch(function () {
        clearTimeout(to);
        typing.remove();
        var note = lang === "bn" ? "\n\n<i>(লোকাল মোড — লাইভ AI ব্যাকএন্ড পাওয়া যায়নি)</i>" : "\n\n<i>(Local mode — live AI backend unreachable)</i>";
        addMsg("bot", esc(answerFor(id)) + note);
        aiHist("assistant", answerFor(id));
      });
  }
  function ask(text, forced) {
    var clean = (text || "").trim();
    if (!clean) return;
    addMsg("user", esc(clean));
    aiHist("user", clean);
    var id = forced || detectIntent(clean);
    var typing = addMsg("bot typing", "<i></i><i></i><i></i>");
    if (aiUrl()) { askSmart(clean, typing, id); return; }
    setTimeout(function () {
      typing.remove();
      var a = answerFor(id);
      addMsg("bot", esc(a));
      aiHist("assistant", a);
    }, 430);
  }
  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("#setLang, [data-lang], #langBtn")) setTimeout(setAsstStatus, 80);
  }, true);
  setAsstStatus();

  $("#chatForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var input = $("#chatInput");
    ask(input.value);
    input.value = "";
  });
  $("#suggest").addEventListener("click", function (e) {
    var b = e.target.closest("[data-intent]");
    if (b) ask(b.textContent.trim(), b.getAttribute("data-intent"));
  });
  $("#chatReset").addEventListener("click", function () {
    chat.innerHTML = "";
    chatHist = [];
    chatStarted = false;
    botSay("asst_hello");
    toast(t("chat_cleared"));
  });
  $("#heroAsk").addEventListener("click", function () {
    var box = $("#assistant");
    box.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(function () { $("#chatInput").focus(); }, 450);
  });

  /* ---------------- Contact form ---------------- */
  var form = $("#briefForm");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var nameEl = $("#fName"), msgEl = $("#fMsg"), note = $("#formNote");
    var name = nameEl.value.trim(), msg = msgEl.value.trim();
    nameEl.classList.toggle("invalid", !name);
    msgEl.classList.toggle("invalid", !msg);
    if (!name || !msg) {
      note.textContent = t("form_fix");
      note.hidden = false;
      (!name ? nameEl : msgEl).focus();
      return;
    }
    note.hidden = true;
    var sel = $("#fType");
    var type = sel.options[sel.selectedIndex].textContent.trim();
    var body = t("mail_hi") + "\n\n" + t("mail_name") + ": " + name + "\n" + t("mail_type") + ": " + type + "\n\n" + t("mail_brief") + ":\n" + msg + "\n";
    window.location.href = "mailto:Polash@programmer.net?subject=" + encodeURIComponent(t("mail_subject") + " — " + type) + "&body=" + encodeURIComponent(body);
    toast(lang === "bn" ? "ইমেইল ড্রাফট খোলা হচ্ছে…" : "Opening your email draft…");
  });

  /* ---------------- Command palette ---------------- */
  var pal = $("#palette"), palInput = $("#paletteInput"), palList = $("#paletteList");
  var palItems = [], palSel = 0;

  function buildItems(q) {
    var items = [];
    $$("#nav a").forEach(function (a) {
      items.push({ label: a.textContent.trim(), sub: lang === "bn" ? "সেকশন" : "Section", run: function () { location.hash = a.getAttribute("href"); } });
    });
    [["#vault", "nav_vault"], ["#workspace", "nav_workspace"], ["#youtube", "nav_youtube"], ["#aifree", "nav_aifree"],
     ["#automation", "nav_automation"], ["#studio", "nav_studio"], ["#settings", "nav_settings"], ["#designs", "nav_designs"], ["#prompts", "nav_prompts"]
    ].forEach(function (r) {
      items.push({ label: t(r[1]), sub: lang === "bn" ? "সেকশন" : "Section", run: function () { location.hash = r[0]; } });
    });
    TOOLS.forEach(function (x) {
      items.push({ label: x.name, sub: x.cat, run: function () { window.open(x.url, "_blank", "noopener"); } });
    });
    items.push({ label: t("act_lang"), sub: "⌨", run: function () { $("#langBtn").click(); } });
    items.push({ label: t("act_theme"), sub: "⌨", run: function () { $("#themeBtn").click(); } });
    var qq = (q || "").trim().toLowerCase();
    if (!qq) return items.slice(0, 12);
    return items.filter(function (i) { return (i.label + " " + i.sub).toLowerCase().indexOf(qq) !== -1; }).slice(0, 14);
  }
  function renderPalette() {
    palItems = buildItems(palInput.value);
    if (palSel >= palItems.length) palSel = 0;
    if (!palItems.length) {
      palList.innerHTML = '<li class="none">' + esc(t("no_results")) + "</li>";
      return;
    }
    palList.innerHTML = palItems.map(function (it, i) {
      return '<li role="option" data-i="' + i + '" class="' + (i === palSel ? "sel" : "") + '"><span>' + esc(it.label) + "</span><small>" + esc(it.sub) + "</small></li>";
    }).join("");
  }
  function openPalette() {
    pal.hidden = false;
    palInput.value = "";
    palSel = 0;
    renderPalette();
    setTimeout(function () { palInput.focus(); }, 30);
  }
  function closePalette() { pal.hidden = true; }
  function runPalette(i) {
    var it = palItems[i];
    if (!it) return;
    closePalette();
    it.run();
  }
  $("#searchBtn").addEventListener("click", openPalette);
  $("#paletteClose").addEventListener("click", closePalette);
  palInput.addEventListener("input", function () { palSel = 0; renderPalette(); });
  palList.addEventListener("click", function (e) {
    var li = e.target.closest("li[data-i]");
    if (li) runPalette(+li.getAttribute("data-i"));
  });
  pal.addEventListener("click", function (e) { if (e.target === pal) closePalette(); });
  palInput.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { e.preventDefault(); palSel = (palSel + 1) % Math.max(palItems.length, 1); renderPalette(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); palSel = (palSel - 1 + palItems.length) % Math.max(palItems.length, 1); renderPalette(); }
    else if (e.key === "Enter") { e.preventDefault(); runPalette(palSel); }
    else if (e.key === "Escape") closePalette();
  });
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      pal.hidden ? openPalette() : closePalette();
      return;
    }
    if (e.key === "Escape" && !pal.hidden) closePalette();
    var tag = (document.activeElement && document.activeElement.tagName) || "";
    if (e.key === "/" && pal.hidden && ["INPUT", "TEXTAREA", "SELECT"].indexOf(tag) === -1) {
      e.preventDefault();
      openPalette();
    }
  });



  /* =================================================================
     12 designs: metadata, previews, dock, picker
     ================================================================= */
  var DESIGNS = [
    { id: "aurora", name: "Aurora Glass", colors: ["#8b5cf6", "#4ce0f5", "#ffc861"], bg: "linear-gradient(150deg,#0b0d26,#221b4d 60%,#0d2b45)", fg: "#eef2ff", accent: "linear-gradient(100deg,#ffc861,#4ce0f5)" },
    { id: "noir", name: "Editorial Noir", colors: ["#d8b475", "#f4f1ea", "#1a1a1a"], bg: "linear-gradient(150deg,#0a0a0c,#16151a)", fg: "#f4f1ea", accent: "linear-gradient(100deg,#d8b475,#f0dcb4)" },
    { id: "brutalist", name: "Neo Brutalist", colors: ["#e8ff3f", "#101010", "#2f6bff"], bg: "linear-gradient(150deg,#fdf6e3,#f4ecd8)", fg: "#101010", accent: "linear-gradient(100deg,#e8ff3f,#2f6bff)" },
    { id: "cyberpunk", name: "Cyberpunk Neon", colors: ["#ff2cd6", "#22f0ff", "#8e5cff"], bg: "linear-gradient(150deg,#05030f,#170a38 60%,#2a0a2e)", fg: "#f3ecff", accent: "linear-gradient(100deg,#22f0ff,#ff2cd6)" },
    { id: "swiss", name: "Swiss Grid", colors: ["#d81e06", "#111111", "#f1f1ee"], bg: "linear-gradient(150deg,#f7f7f5,#ececE7)", fg: "#111111", accent: "linear-gradient(100deg,#d81e06,#ff7a5c)" },
    { id: "vaporwave", name: "Vaporwave Sunset", colors: ["#ff9d7a", "#ffd479", "#a97bff"], bg: "linear-gradient(150deg,#241348,#3d1a63 55%,#6b2a63)", fg: "#fff4fb", accent: "linear-gradient(100deg,#ffd479,#ff9d7a,#a97bff)" },
    { id: "bento", name: "Bento Dashboard", colors: ["#1f5eff", "#12b76a", "#f2f4f9"], bg: "linear-gradient(150deg,#f6f7fb,#e9edf6)", fg: "#0b1226", accent: "linear-gradient(100deg,#1f5eff,#7c5cff)" },
    { id: "luxury", name: "Golden Hour", colors: ["#d8be8c", "#123027", "#f6f1e6"], bg: "linear-gradient(150deg,#0c1614,#16302a 60%,#0f201b)", fg: "#f6f1e6", accent: "linear-gradient(100deg,#b9955a,#f0dcb4)" },
    { id: "terminal", name: "Terminal Hacker", colors: ["#34ff96", "#0a2b18", "#a8ff60"], bg: "linear-gradient(150deg,#030906,#061109)", fg: "#d8ffe8", accent: "linear-gradient(100deg,#34ff96,#a8ff60)" },
    { id: "playful", name: "Playful Soft", colors: ["#7c3aed", "#ff6ec7", "#06b6d4"], bg: "linear-gradient(150deg,#f4f0ff,#ffe9f7 60%,#e6fbff)", fg: "#251345", accent: "linear-gradient(100deg,#7c3aed,#ff6ec7,#06b6d4)" },
    { id: "glass", name: "Glass Air", colors: ["#2563eb", "#06b6d4", "#ec4899"], bg: "linear-gradient(150deg,#dbe6ff,#e9e2ff 45%,#d6f6ef)", fg: "#10203a", accent: "linear-gradient(100deg,#2563eb,#7c3aed,#06b6d4)" },
    { id: "emerald", name: "Emerald Minimal", colors: ["#0f7a51", "#0f7a51", "#f5f7f2"], bg: "linear-gradient(150deg,#f5f7f2,#eaf0e7)", fg: "#14201a", accent: "linear-gradient(100deg,#0f7a51,#4ade9b)" }
  ];

  var designEl = document.getElementById("skinData");
  var designCss = document.getElementById("skinStyle");
  var designDock = document.getElementById("designDock");
  var heroPicker = document.getElementById("heroPreview");
  var previewGrid = document.getElementById("previewGrid");
  var designTag = document.getElementById("designTag");
  var SKINS = designEl ? JSON.parse(designEl.textContent).skins : {};
  var designIdx = 0;

  function previewMarkup(d, i, cls) {
    var dots = d.colors.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join("");
    return '<span class="pv" style="background:' + d.bg + ';color:' + d.fg + '">' +
        '<span class="bar"><i style="background:' + d.colors[0] + '"></i><i style="background:' + d.colors[1] + '"></i><i style="background:' + d.colors[2] + '"></i></span>' +
        '<h4>Build. Learn.<br>Earn. Grow.</h4>' +
        '<p>One calm workspace for tools, services and clients.</p>' +
        '<span class="chipm" style="background:' + d.accent + '"></span>' +
        '<span class="row"><i style="background:' + d.colors[0] + '"></i><i style="background:' + d.colors[1] + '"></i><i style="background:' + d.colors[2] + '"></i></span>' +
      '</span>';
  }

  function buildDesignUI() {
    if (!designCss || !SKINS || !Object.keys(SKINS).length) return;

    if (previewGrid) {
      previewGrid.innerHTML = DESIGNS.map(function (d, i) {
        return '<button type="button" class="preview" data-design="' + d.id + '" aria-label="Use ' + d.name + ' design">' +
          '<span class="pcheck">✓</span>' +
          previewMarkup(d, i) +
          '<span class="pmeta"><span class="pname"><span class="pdots">' +
            d.colors.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join("") +
          '</span>' + d.name + '</span><span class="pnum">' + String(i + 1).padStart(2, "0") + '</span></span>' +
        '</button>';
      }).join("");
    }

    if (heroPicker) {
      heroPicker.innerHTML = DESIGNS.map(function (d) {
        return '<i style="background:' + d.accent.replace("linear-gradient(100deg,", "linear-gradient(100deg,") + '"></i>';
      }).join("") + '<b id="heroPickerLabel">12 designs</b><span class="hp-arrow">↗</span>';
      var lbl = t("designs_hero");
      var l = document.getElementById("heroPickerLabel");
      if (l) l.textContent = lbl;
    }

    if (designDock) {
      designDock.innerHTML = '<span class="lbl">Design</span>' + DESIGNS.map(function (d) {
        return '<button type="button" data-design="' + d.id + '">' +
          '<span class="di" style="background:' + d.accent + '"></span>' + d.name + '</button>';
      }).join("") +
      '<span class="sep"></span><button type="button" data-design-cycle="1" aria-label="Next design">Shuffle ⇄</button>';
    }

    document.documentElement.setAttribute("data-combined", "true");
  }

  function applyDesign(id, remember) {
    var idx = -1;
    DESIGNS.forEach(function (d, i) { if (d.id === id) idx = i; });
    if (idx < 0) idx = 0;
    var d = DESIGNS[idx];
    designIdx = idx;
    if (SKINS[d.id]) designCss.textContent = SKINS[d.id];
    else if (SKINS["aurora"]) designCss.textContent = SKINS["aurora"];
    document.querySelectorAll("[data-design]").forEach(function (b) {
      var on = b.getAttribute("data-design") === d.id;
      b.classList.toggle("on", on);
      if (b.hasAttribute("aria-pressed")) b.setAttribute("aria-pressed", String(on));
    });
    if (designTag) designTag.textContent = "Design " + (idx + 1) + " / " + DESIGNS.length + " · " + d.name;
    document.title = "Polash AI OS — " + d.name;
    var meta = document.querySelector('meta[name="design"]');
    if (meta) meta.setAttribute("content", d.name);
    var tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.setAttribute("content", theme === "light" ? "#f4f6fb" : "#0a0f1e");
    var activeBtn = document.querySelector('.design-dock [data-design].on');
    if (activeBtn && activeBtn.scrollIntoView) {
      try { activeBtn.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" }); } catch (e) {}
    }
    if (remember) { try { localStorage.setItem("pao-design", d.id); } catch (e) {} }
    // designs with a native light look should open in light mode
    var native = { brutalist: "light", swiss: "light", bento: "light", playful: "light", glass: "light", emerald: "light" };
    if (!themeTouched && native[d.id] && theme !== "light") { theme = "light"; applyTheme(); }
    else if (!themeTouched && !native[d.id] && theme !== "dark") { theme = "dark"; applyTheme(); }
  }
  var themeTouched = false;

  function cycleDesign() {
    var next = (designIdx + 1) % DESIGNS.length;
    applyDesign(DESIGNS[next].id, true);
    toast(DESIGNS[next].name);
  }

  buildDesignUI();

  if (heroPicker) {
    heroPicker.setAttribute("role", "button");
    heroPicker.setAttribute("tabindex", "0");
    heroPicker.setAttribute("aria-label", "See all 12 designs");
    heroPicker.addEventListener("click", function () {
      var g = document.getElementById("designs");
      if (g) g.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    heroPicker.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); heroPicker.click(); }
    });
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-design], [data-design-cycle]");
    if (!b) return;
    e.preventDefault();
    if (b.hasAttribute("data-design-cycle")) { cycleDesign(); return; }
    applyDesign(b.getAttribute("data-design"), true);
    if (b.classList.contains("preview")) {
      var box = document.getElementById("designs");
      if (box) box.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  (function initPickers() {
    var cyc = document.getElementById("cycleDesign");
    if (cyc) cyc.addEventListener("click", cycleDesign);
    var saved = null;
    try { saved = localStorage.getItem("pao-design"); } catch (e) {}
    applyDesign(saved || "aurora", false);
  })();


  /* =================================================================
     [1] BOOT SEQUENCE — first load of each session (~1.7s, skippable)
     ================================================================= */
  (function boot() {
    var el = $("#boot");
    if (!el) return;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var seen = false;
    try { seen = sessionStorage.getItem("pao-booted") === "1"; } catch (e) {}
    if (seen || reduced) { el.remove(); return; }
    try { sessionStorage.setItem("pao-booted", "1"); } catch (e) {}

    var lines = [
      "initializing polash-ai-os v3…",
      "loading 20 AI tools <b>ok</b>",
      "loading 24 prompts <b>ok</b>",
      "12 designs mounted <b>ready</b>"
    ];
    var box = $("#bootLines"), bar = $("#bootBar");
    lines.forEach(function (txt, i) {
      setTimeout(function () {
        if (!box) return;
        var d = document.createElement("div");
        d.className = "boot-line";
        d.innerHTML = "&gt; " + txt;
        box.appendChild(d);
        if (bar) bar.style.width = Math.round(((i + 1) / lines.length) * 100) + "%";
      }, 180 + i * 320);
    });
    var closed = false;
    function finish() {
      if (closed) return;
      closed = true;
      el.classList.add("done");
      setTimeout(function () { if (el.parentNode) el.remove(); }, 650);
    }
    var t = setTimeout(finish, 1750);
    el.addEventListener("click", function () { clearTimeout(t); finish(); });
    document.addEventListener("keydown", function esc(e) {
      if (e.key === "Escape" || e.key === "Enter") { clearTimeout(t); finish(); document.removeEventListener("keydown", esc); }
    });
  })();

  /* =================================================================
     [1] OS STATUS BAR — live Dhaka clock (seconds) + date
     ================================================================= */
  (function osbar() {
    var c = $("#osClock"), d = $("#osDate");
    if (!c && !d) return;
    function tick() {
      var now = new Date();
      var locale = lang === "bn" ? "bn-BD" : "en-GB";
      if (c) c.textContent = new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZone: "Asia/Dhaka" }).format(now);
      if (d) d.textContent = new Intl.DateTimeFormat(locale, { weekday: "short", day: "numeric", month: "short", timeZone: "Asia/Dhaka" }).format(now);
    }
    tick();
    setInterval(tick, 1000);
  })();

  /* =================================================================
     [7] MOTION — staggered reveal index + magnetic buttons
     ================================================================= */
  (function stagger() {
    var groups = new Map();
    $$(".reveal").forEach(function (el) {
      var p = el.parentNode;
      if (!groups.has(p)) groups.set(p, 0);
      var i = Math.min(groups.get(p), 5);
      groups.set(p, i + 1);
      el.style.setProperty("--i", i);
    });
  })();

  (function magnetic() {
    if (!window.matchMedia || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    $$(".btn").forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        var dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        btn.classList.add("mag");
        btn.style.setProperty("--mx", (dx * 4).toFixed(1) + "px");
        btn.style.setProperty("--my", (dy * 3).toFixed(1) + "px");
      });
      btn.addEventListener("pointerleave", function () {
        btn.classList.remove("mag");
        btn.style.removeProperty("--mx");
        btn.style.removeProperty("--my");
      });
    });
  })();

  /* ===================================================================
     PORTED OS SECTIONS — Vault · Workspace · YouTube · Free AI ·
     Automation · Smart Studio · Settings (from the original site)
     =================================================================== */
  function lsGet(k, d) {
    try { var v = localStorage.getItem("paos:" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; }
  }
  function lsSet(k, v) { try { localStorage.setItem("paos:" + k, JSON.stringify(v)); } catch (e) {} }
  function rawGet(k, d) {
    try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; }
  }
  function rawSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function uid(p) { return (p || "id") + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function L(en, bn) { return lang === "bn" ? bn : en; }
  function fmtD(d) {
    try { return new Date(d).toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB", { day: "2-digit", month: "short", year: "numeric" }); }
    catch (e) { return String(d); }
  }
  function fmtB(b) {
    if (b < 1024) return b + " B";
    if (b < 1048576) return (b / 1024).toFixed(1) + " KB";
    return (b / 1048576).toFixed(2) + " MB";
  }
  function osCopy(txt, msg) {
    var done = function () { toast(msg || "Copied"); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(done, function () { osCopyFallback(txt); done(); });
    } else { osCopyFallback(txt); done(); }
  }
  function osCopyFallback(txt) {
    var ta = document.createElement("textarea");
    ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    ta.remove();
  }

  /* ---------- generic modal (uses .reader styles) ---------- */
  var osModal = null;
  function openOsModal(title, body, foot) {
    closeOsModal();
    osModal = document.createElement("div");
    osModal.className = "reader os-modal";
    osModal.innerHTML = '<div class="reader-box card"><button class="icon-btn reader-x" type="button" aria-label="Close">✕</button>' +
      "<h4>" + title + "</h4><div class=\"osm-body\">" + body + "</div>" +
      (foot ? '<div class="modal-foot">' + foot + "</div>" : "") + "</div>";
    document.body.appendChild(osModal);
    osModal.addEventListener("click", function (e) { if (e.target === osModal) closeOsModal(); });
    osModal.querySelector(".reader-x").addEventListener("click", closeOsModal);
    document.addEventListener("keydown", osModalEsc);
    return osModal;
  }
  function osModalEsc(e) { if (e.key === "Escape") closeOsModal(); }
  function closeOsModal() {
    if (osModal) { osModal.remove(); osModal = null; document.removeEventListener("keydown", osModalEsc); }
  }

  /* ================= 11 · KNOWLEDGE VAULT ================= */
  var vTab = "notes", vQ = "", vType = "all";
  var PB_TYPES = ["Learning", "SEO", "Marketing", "Teaching", "Research", "YouTube", "AI"];
  function vaultSeed(k) {
    if (k === "prompts") {
      return (CONTENT.workspace && CONTENT.workspace.chains || []).map(function (c, i) {
        return { id: "ch" + (i + 1), cat: "Workspace", title: c.t, title_bn: c.t_bn, body: c.p };
      });
    }
    return (CONTENT.vault && CONTENT.vault[k]) || [];
  }
  function vaultList(k) {
    var v = lsGet(k, null);
    if (v === null) { v = vaultSeed(k); lsSet(k, v); }
    return v;
  }
  function vaultSave(k, v) { lsSet(k, v); }
  function renderVault() {
    var kn = vaultList("knotes"), pr = vaultList("prompts"), ct = vaultList("certs");
    var knTypes = {};
    kn.forEach(function (n) { knTypes[n.type] = 1; });
    var st = $("#vaultStats");
    if (st) st.innerHTML =
      '<div class="stat-card"><b>' + kn.length + "</b><span>" + L("Vault notes", "ভল্ট নোট") + " · " + Object.keys(knTypes).length + " " + L("types", "টাইপ") + "</span></div>" +
      '<div class="stat-card"><b>' + pr.length + "</b><span>" + L("Prompt library", "প্রম্পট লাইব্রেরি") + " · " + L("copy-ready", "কপি-রেডি") + "</span></div>" +
      '<div class="stat-card"><b>' + ct.length + "</b><span>" + L("Certificates", "সার্টিফিকেট") + " · " + L("courses & awards", "কোর্স ও পুরস্কার") + "</span></div>";
    var total = $("#vaultCount");
    if (total) total.textContent = kn.length + pr.length + ct.length;
    var lbl = $("#vaultNewLabel");
    if (lbl) lbl.textContent = vTab === "notes" ? L("New note", "নোট") : vTab === "prompts" ? L("New prompt", "প্রম্পট") : L("Add certificate", "সার্টিফিকেট");
    $$("#vaultTabs .tb-tab").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-tab") === vTab); });
    var body = $("#vaultBody");
    if (!body) return;
    if (vTab === "notes") {
      var chips = ['<button class="chip' + (vType === "all" ? " active" : "") + '" data-vt="all">' + L("All types", "সব টাইপ") + "</button>"]
        .concat(PB_TYPES.map(function (ty) {
          return '<button class="chip' + (vType === ty ? " active" : "") + '" data-vt="' + ty + '">' + esc(ty) + "</button>";
        })).join("");
      var list = kn.filter(function (n) {
        return (vType === "all" || n.type === vType) &&
          (!vQ || (n.t + " " + n.body + " " + (n.tags || "")).toLowerCase().indexOf(vQ) > -1);
      }).sort(function (a, b) { return (b.pin ? 1 : 0) - (a.pin ? 1 : 0) || (b.ts || 0) - (a.ts || 0); });
      body.innerHTML = '<div class="tb-row" style="margin-top:0">' + chips + "</div>" +
        (list.length ? '<div class="vault-grid">' + list.map(function (n) {
          return '<article class="vnote' + (n.pin ? " pinned" : "") + '" data-id="' + esc(n.id) + '">' +
            '<div class="vnote-top"><span class="pill pill-gold">' + esc(n.type || "Note") + "</span>" +
            (n.pin ? '<span class="pill pill-cyan">★ ' + L("Pinned", "পিন") + "</span>" : "") +
            '<span class="v-actions"><button class="v-mini" data-a="pin" title="Pin">★</button><button class="v-mini" data-a="del" title="Delete">🗑</button></span></div>' +
            "<b>" + esc(n.t) + "</b><p>" + esc(n.body) + "</p>" +
            '<div class="v-tags">' + String(n.tags || "").split(",").map(function (tg) { return tg.trim() ? '<span class="tag">' + esc(tg.trim()) + "</span>" : ""; }).join("") + "</div></article>";
        }).join("") + "</div>"
          : '<div class="empty"><b>' + L("No notes yet", "এখনো কোনো নোট নেই") + "</b>" + L("Capture your first insight — it stays on this device", "প্রথমটি লিখুন — ডিভাইসেই থাকবে") + "</div>");
    } else if (vTab === "prompts") {
      var plist = pr.filter(function (p) {
        return !vQ || ((p.title || "") + " " + (p.body || "") + " " + (p.cat || "")).toLowerCase().indexOf(vQ) > -1;
      });
      body.innerHTML = plist.length ? '<div class="vault-grid">' + plist.map(function (p) {
        return '<article class="vprompt" data-id="' + esc(p.id) + '">' +
          '<div class="vp-top"><span class="pill pill-cyan">' + esc(p.cat || "Prompt") + "</span><b>" + esc(L(p.title || "", p.title_bn || p.title || "")) + "</b>" +
          '<span class="v-actions"><button class="v-mini" data-a="del" title="Delete">🗑</button></span></div>' +
          '<div class="vp-body">' + esc(p.body || "") + "</div>" +
          '<div class="btn-row"><button class="btn btn-primary btn-sm" data-a="copy">⧉ ' + L("Copy prompt", "প্রম্পট কপি") + "</button></div></article>";
      }).join("") + "</div>"
        : '<div class="empty"><b>' + L("No prompts match", "কিছু মেলেনি") + "</b>" + L("Try another keyword or add a new one", "অন্য শব্দ দিন বা নতুন যোগ করুন") + "</div>";
    } else {
      body.innerHTML = ct.length ? '<div class="vault-grid">' + ct.map(function (c) {
        var pct = Math.max(0, Math.min(100, Number(c.pct) || 0));
        return '<article class="cert-card" data-id="' + esc(c.id) + '">' +
          '<div class="ring" style="--p:' + pct + '"><b>' + pct + "%</b></div>" +
          '<div class="cert-meta" style="flex:1;min-width:0"><b>' + esc(c.course) + "</b><small>" + esc(c.org || "") + (c.date ? " · " + fmtD(c.date) : "") + "</small>" +
          '<div class="btn-row">' + (c.url ? '<a class="btn btn-ghost btn-sm" href="' + esc(c.url) + '" target="_blank" rel="noopener">↗ ' + L("Credential", "সার্টিফিকেট") + "</a>" : "") +
          '<button class="btn btn-ghost btn-sm" data-a="del">' + L("Remove", "সরান") + "</button></div></div></article>";
      }).join("") + "</div>"
        : '<div class="empty"><b>' + L("No certificates yet", "এখনো কোনো সার্টিফিকেট নেই") + "</b>" + L("Add your courses and certifications", "আপনার কোর্স ও সার্টিফিকেট যোগ করুন") + "</div>";
    }
  }
  function vaultNewModal() {
    if (vTab === "notes") {
      openOsModal(L("New vault note", "নতুন ভল্ট নোট"),
        '<div class="g2"><div class="field"><label class="label">' + L("Title", "শিরোনাম") + '</label><input class="input" id="osmT" placeholder="e.g. Outreach script that works"></div>' +
        '<div class="field"><label class="label">' + L("Type", "টাইপ") + '</label><select class="select" id="osmTy">' + PB_TYPES.map(function (t2) { return "<option>" + t2 + "</option>"; }).join("") + "</select></div></div>" +
        '<div class="field"><label class="label">' + L("Tags (comma separated)", "ট্যাগ (কমা দিয়ে)") + '</label><input class="input" id="osmTags" placeholder="outreach, script"></div>' +
        '<div class="field"><label class="label">' + L("Body", "বডি") + '</label><textarea class="textarea" rows="6" id="osmB" placeholder="Write the insight, checklist or workflow…"></textarea></div>',
        '<button class="btn btn-ghost btn-sm" data-a="mclose">' + L("Cancel", "বাতিল") + '</button><button class="btn btn-primary btn-sm" data-a="saveNote">' + L("Save note", "নোট সেভ") + "</button>");
    } else if (vTab === "prompts") {
      openOsModal(L("New prompt", "নতুন প্রম্পট"),
        '<div class="g2"><div class="field"><label class="label">' + L("Title", "শিরোনাম") + '</label><input class="input" id="osmT" placeholder="e.g. Client reply that converts"></div>' +
        '<div class="field"><label class="label">' + L("Category", "ক্যাটাগরি") + '</label><input class="input" id="osmCat" placeholder="SEO"></div></div>' +
        '<div class="field"><label class="label">' + L("Prompt body", "প্রম্পট বডি") + '</label><textarea class="textarea" rows="7" id="osmB" placeholder="Paste the full prompt…"></textarea></div>',
        '<button class="btn btn-ghost btn-sm" data-a="mclose">' + L("Cancel", "বাতিল") + '</button><button class="btn btn-primary btn-sm" data-a="savePrompt">' + L("Save prompt", "প্রম্পট সেভ") + "</button>");
    } else {
      openOsModal(L("Add certificate", "সার্টিফিকেট যোগ"),
        '<div class="g2"><div class="field"><label class="label">' + L("Course", "কোর্স") + '</label><input class="input" id="osmT" placeholder="e.g. Google Ads Search Certification"></div>' +
        '<div class="field"><label class="label">' + L("Organization", "প্রতিষ্ঠান") + '</label><input class="input" id="osmOrg" placeholder="Google Skillshop"></div></div>' +
        '<div class="g2"><div class="field"><label class="label">' + L("Date", "তারিখ") + '</label><input class="input" id="osmDate" type="date"></div>' +
        '<div class="field"><label class="label">' + L("Progress %", "অগ্রগতি %") + '</label><input class="input" id="osmPct" type="number" min="0" max="100" value="100"></div></div>' +
        '<div class="field"><label class="label">' + L("Credential URL", "সার্টিফিকেট লিংক") + '</label><input class="input" id="osmUrl" placeholder="https://…"></div>',
        '<button class="btn btn-ghost btn-sm" data-a="mclose">' + L("Cancel", "বাতিল") + '</button><button class="btn btn-primary btn-sm" data-a="saveCert">' + L("Add", "যোগ") + "</button>");
    }
  }
  function bindVault() {
    var tabs = $("#vaultTabs");
    if (tabs) tabs.addEventListener("click", function (e) {
      var b = e.target.closest("[data-tab]"); if (!b) return;
      vTab = b.getAttribute("data-tab"); vType = "all"; renderVault();
    });
    var srch = $("#vaultSearch");
    if (srch) srch.addEventListener("input", function () { vQ = this.value.trim().toLowerCase(); renderVault(); });
    var nb = $("#vaultNew");
    if (nb) nb.addEventListener("click", vaultNewModal);
    var body = $("#vaultBody");
    if (body) body.addEventListener("click", function (e) {
      var vt = e.target.closest("[data-vt]");
      if (vt) { vType = vt.getAttribute("data-vt"); renderVault(); return; }
      var btn = e.target.closest("[data-a]"); if (!btn) return;
      var card = btn.closest("[data-id]"); if (!card) return;
      var id = card.getAttribute("data-id"), a = btn.getAttribute("data-a");
      if (vTab === "notes") {
        var kn = vaultList("knotes"), i = kn.findIndex(function (n) { return n.id === id; });
        if (i < 0) return;
        if (a === "pin") { kn[i].pin = !kn[i].pin; vaultSave("knotes", kn); renderVault(); }
        if (a === "del") { kn.splice(i, 1); vaultSave("knotes", kn); renderVault(); toast(L("Note deleted", "নোট মুছে ফেলা হয়েছে")); }
      } else if (vTab === "prompts") {
        var pr = vaultList("prompts"), j = pr.findIndex(function (p) { return p.id === id; });
        if (j < 0) return;
        if (a === "copy") osCopy(pr[j].body || "", L("Prompt copied", "প্রম্পট কপি হয়েছে"));
        if (a === "del") { pr.splice(j, 1); vaultSave("prompts", pr); renderVault(); toast(L("Prompt deleted", "প্রম্পট মুছে ফেলা হয়েছে")); }
      } else {
        var ct = vaultList("certs"), k = ct.findIndex(function (c) { return c.id === id; });
        if (k >= 0 && a === "del") { ct.splice(k, 1); vaultSave("certs", ct); renderVault(); toast(L("Certificate removed", "সার্টিফিকেট সরানো হয়েছে")); }
      }
    });
    if (osModalDelegated !== true) {
      document.addEventListener("click", function (e) {
        var btn = e.target.closest(".os-modal [data-a]"); if (!btn) return;
        var a = btn.getAttribute("data-a");
        if (a === "mclose") { closeOsModal(); return; }
        var g = function (id) { var el = $("#" + id); return el ? el.value.trim() : ""; };
        if (a === "saveNote") {
          var t = g("osmT"); if (!t) { toast(L("Title is required", "শিরোনাম দিন")); return; }
          var kn = vaultList("knotes");
          kn.unshift({ id: uid("kn"), t: t, type: g("osmTy") || "Learning", tags: g("osmTags"), body: g("osmB"), pin: false, ts: Date.now() });
          vaultSave("knotes", kn); closeOsModal(); renderVault(); toast(L("Note saved", "নোট সেভ হয়েছে"));
        } else if (a === "savePrompt") {
          var pt = g("osmT"); if (!pt) { toast(L("Title is required", "শিরোনাম দিন")); return; }
          var pr = vaultList("prompts");
          pr.unshift({ id: uid("pr"), cat: g("osmCat") || "General", title: pt, body: g("osmB") });
          vaultSave("prompts", pr); closeOsModal(); renderVault(); toast(L("Prompt saved", "প্রম্পট সেভ হয়েছে"));
        } else if (a === "saveCert") {
          var ct2 = g("osmT"); if (!ct2) { toast(L("Course name is required", "কোর্সের নাম দিন")); return; }
          var ct = vaultList("certs");
          ct.unshift({ id: uid("ct"), course: ct2, org: g("osmOrg"), date: g("osmDate"), pct: Number(g("osmPct")) || 100, url: g("osmUrl") });
          vaultSave("certs", ct); closeOsModal(); renderVault(); toast(L("Certificate added", "সার্টিফিকেট যোগ হয়েছে"));
        }
      });
      osModalDelegated = true;
    }
  }
  var osModalDelegated = false;

  /* ================= 12 · PLAYBOOK WORKSPACE ================= */
  var termLines = [], termSeeded = false, termTimer = null;
  function agentLog(msg, level) {
    var t = new Date().toTimeString().slice(0, 8);
    termLines.push({ t: t, m: msg, l: level || "info" });
    if (termLines.length > 140) termLines.shift();
    var b = $("#termBody"); if (!b) return;
    b.innerHTML = termLines.map(function (l) {
      return '<div class="at-' + l.l + '"><span class="at-ts">' + l.t + "</span>" + l.m + "</div>";
    }).join("");
    b.scrollTop = b.scrollHeight;
  }
  function termSeed() {
    if (termSeeded) return;
    termSeeded = true;
    (CONTENT.workspace && CONTENT.workspace.termSeed || []).forEach(function (s, i) {
      setTimeout(function () { agentLog(s.m, s.l); }, 260 + i * 320);
    });
    if (!termTimer) termTimer = setInterval(function () {
      var el = $("#agentTerm"); if (!el || termLines.length === 0) return;
      var msgs = ["heartbeat: ok · memory stable", "watch: free-ai.json unchanged", "sync: localStorage paos:* clean", "agent: idle — awaiting command"];
      agentLog(msgs[Math.floor(Math.random() * msgs.length)], "dim");
    }, 14000);
  }
  var TERM_PAGES = {
    home: "start", start: "start", dashboard: "start", tools: "tools", prompts: "prompts", services: "services",
    work: "work", portfolio: "work", pricing: "pricing", apps: "apps", time: "time", grow: "grow",
    blog: "blog", insights: "blog", vault: "vault", knowledge: "vault", playbook: "vault", workspace: "workspace",
    youtube: "youtube", aifree: "aifree", automation: "automation", smart: "studio", studio: "studio",
    settings: "settings", designs: "designs", contact: "contact"
  };
  function runTermCommand(raw) {
    var cmd = (raw || "").trim(); if (!cmd) return;
    agentLog("polash@ai-os:~$ " + cmd.replace(/</g, "&lt;"), "cmd");
    var parts = cmd.split(/\s+/), c = parts[0].toLowerCase(), arg = parts.slice(1).join(" ");
    if (c === "help") {
      agentLog("commands: help · status · pages · open &lt;page&gt; · time · whoami · theme · lang · clear", "cyan");
      agentLog("examples: open youtube | open settings | status", "dim");
    } else if (c === "status") {
      agentLog("status: ALL SYSTEMS GREEN — 18 sections · 12 designs · EN/BN · PWA ready", "ok");
    } else if (c === "pages") {
      agentLog("pages: " + Object.keys(TERM_PAGES).join(" · "), "info");
    } else if (c === "open") {
      var pg = (arg || "").toLowerCase().replace("#", "");
      var id = TERM_PAGES[pg];
      if (!id) agentLog("unknown page: " + esc(pg) + " — try 'pages'", "err");
      else { location.hash = "#" + id; agentLog("opening #" + id + " …", "ok"); }
    } else if (c === "time") {
      agentLog("now: " + new Date().toLocaleString(lang === "bn" ? "bn-BD" : "en-GB"), "info");
    } else if (c === "whoami") {
      agentLog("Monjurul Islam Polash — SEO · freelancing · teaching · YouTube (13 channels)", "cyan");
    } else if (c === "theme") {
      var tb = $("#themeBtn"); if (tb) tb.click(); agentLog("theme toggled", "ok");
    } else if (c === "lang") {
      var lb = $("#langBtn"); if (lb) lb.click(); agentLog("language toggled", "ok");
    } else if (c === "clear") {
      termLines = []; var b = $("#termBody"); if (b) b.innerHTML = "";
    } else {
      agentLog("unknown command: " + esc(c) + " — type 'help'", "err");
    }
  }
  function wsItems(id) {
    var over = lsGet("workspaceItems", {});
    return over[id] || (CONTENT.workspace && CONTENT.workspace.items[id]) || [];
  }
  function renderWs() {
    var cols = $("#colGrid");
    if (cols) cols.innerHTML = (CONTENT.workspace && CONTENT.workspace.collections || []).map(function (c) {
      var items = wsItems(c.id);
      return '<button class="col-card" type="button" data-col="' + esc(c.id) + '">' +
        '<span class="cc-top"><span class="cc-e">' + c.e + '</span><span><span class="cc-t">' + esc(L(c.t, c.t)) + '</span><span class="cc-d">' + esc(L(c.d, c.d_bn)) + '</span></span><span class="cc-n">' + items.length + "</span></span>" +
        '<span class="cc-items">' + items.slice(0, 2).map(function (it) { return "<span>📁 " + esc(it) + "</span>"; }).join("") +
        (items.length > 2 ? '<span class="cc-more">+' + (items.length - 2) + " " + L("more", "আরও") + "</span>" : "") + "</span></button>";
    }).join("");
    var chains = $("#chainGrid");
    if (chains) chains.innerHTML = (CONTENT.workspace && CONTENT.workspace.chains || []).map(function (c) {
      return '<article class="chain-card"><b>' + esc(L(c.t, c.t_bn)) + "</b><p>" + esc(c.p) + '</p><div class="btn-row"><button class="btn btn-primary btn-sm" data-copy="' + esc(c.p).replace(/"/g, "&quot;") + '">⧉ ' + L("Copy prompt", "প্রম্পট কপি") + "</button></div></article>";
    }).join("");
    var b = $("#termBody");
    if (b && !b.innerHTML) termSeed();
  }
  function openCollection(id) {
    var c = (CONTENT.workspace && CONTENT.workspace.collections || []).filter(function (x) { return x.id === id; })[0];
    if (!c) return;
    var items = wsItems(id);
    var rows = items.length ? items.map(function (it, idx) {
      return '<div class="list-row"><span class="lr-e">' + c.e + '</span><b>' + esc(it) + '</b><button class="os-x" data-rm="' + idx + '" aria-label="Remove">🗑</button></div>';
    }).join("") : '<div class="empty"><b>' + L("Empty collection", "খালি কালেকশন") + "</b>" + L("Add the first item below", "নিচে প্রথম আইটেম যোগ করুন") + "</div>";
    var m = openOsModal(L(c.t, c.t_bn) + ' <span class="pill pill-mute">' + items.length + "</span>",
      '<div class="list-rows" id="osmList">' + rows + "</div>" +
      '<div class="modal-add"><input class="input" id="osmWsNew" placeholder="' + L("Add item…", "আইটেম যোগ…") + '"><button class="btn btn-primary btn-sm" data-a="wsAdd" data-col="' + esc(id) + '">' + L("Add", "যোগ") + "</button></div>");
    if (!m) return;
    m.addEventListener("click", function (e) {
      var rm = e.target.closest("[data-rm]");
      if (rm) {
        var over = lsGet("workspaceItems", {});
        var arr = (over[id] || wsItems(id)).slice();
        arr.splice(Number(rm.getAttribute("data-rm")), 1);
        over[id] = arr; lsSet("workspaceItems", over);
        closeOsModal(); renderWs(); openCollection(id);
      }
      var ad = e.target.closest('[data-a="wsAdd"]');
      if (ad) {
        var inp = $("#osmWsNew"); var val = inp ? inp.value.trim() : "";
        if (!val) return;
        var ov = lsGet("workspaceItems", {});
        var a2 = (ov[id] || wsItems(id)).slice();
        a2.push(val); ov[id] = a2; lsSet("workspaceItems", ov);
        closeOsModal(); renderWs(); openCollection(id);
        toast(L("Item added", "আইটেম যোগ হয়েছে"));
      }
    });
    var inp2 = $("#osmWsNew");
    if (inp2) inp2.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); var b2 = m.querySelector('[data-a="wsAdd"]'); if (b2) b2.click(); } });
  }
  function bindWs() {
    var cols = $("#colGrid");
    if (cols) cols.addEventListener("click", function (e) {
      var c = e.target.closest("[data-col]"); if (c) openCollection(c.getAttribute("data-col"));
    });
    var chains = $("#chainGrid");
    if (chains) chains.addEventListener("click", function (e) {
      var b = e.target.closest("[data-copy]"); if (b) osCopy(b.getAttribute("data-copy"), L("Prompt copied", "প্রম্পট কপি হয়েছে"));
    });
    var clr = $("#termClr");
    if (clr) clr.addEventListener("click", function () { termLines = []; var b = $("#termBody"); if (b) b.innerHTML = ""; });
    var ti = $("#termInput");
    if (ti) ti.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); runTermCommand(this.value); this.value = ""; }
    });
  }

  /* ================= 13 · YOUTUBE ECOSYSTEM ================= */
  var YT = function () { return CONTENT.yt || {}; };
  function ytPlanAll() { return lsGet("ytPlan", {}); }
  function ytCalAll() { return lsGet("ytCal", []); }
  function renderYt() {
    var y = YT();
    var logo = $("#ytLogo");
    if (logo && y.logo && logo.src !== y.logo) logo.src = y.logo;
    var st = $("#ytStats");
    if (st) st.innerHTML = (y.stats || []).map(function (s) {
      return '<div class="stat-card"><b>' + esc(s.b) + "</b><span>" + esc(L(s.s, s.s_bn)) + "</span></div>";
    }).join("");
    var plan = ytPlanAll();
    var grid = $("#ytHubGrid");
    if (grid) grid.innerHTML = (CHANNELS || []).map(function (c) {
      var freq = (y.freq && y.freq[c.id]) || "2×/week";
      var stt = (y.status && y.status[c.status]) || null;
      var pl = plan[c.id] || [];
      return '<article class="chan-card">' +
        '<div class="chan-top"><span class="chan-flag">' + (c.flag || "▶") + '</span><span style="min-width:0"><span class="chan-name">' + esc(c.name) + '</span><span class="chan-region">' + esc(c.region || "") + " · " + esc(c.lang || "") + "</span></span>" +
        (stt ? '<span class="chan-status pill pill-' + stt.c + '">' + esc(L(stt.en, stt.bn)) + "</span>" : "") + "</div>" +
        '<p class="chan-niche">' + esc(c.niche || "") + "</p>" +
        '<div class="chan-metrics"><span><b>' + esc(c.subs || "—") + "</b>" + L("Subs", "সাব") + "</span><span><b>" + esc(c.videos || "—") + "</b>" + L("Videos", "ভিডিও") + "</span><span><b>" + esc(c.views || "—") + "</b>" + L("Views", "ভিউ") + "</span></div>" +
        '<div class="chan-badges"><span class="pill pill-gold">' + esc(freq) + '</span><span class="pill pill-mute">' + esc((c.niche || "").slice(0, 34)) + "</span></div>" +
        '<div class="chan-plan"><b>' + L("Next up — content plan", "পরবর্তী — কনটেন্ট প্ল্যান") + "</b>" +
        (pl.length ? pl.slice(0, 3).map(function (tp) { return "<span>• " + esc(tp) + "</span>"; }).join("")
          : "<span>" + L("No topics planned yet", "এখনো কোনো টপিক নেই") + "</span>") + "</div>" +
        '<div class="chan-acts"><button class="btn btn-ghost btn-sm" data-plan="' + esc(c.id) + '">✎ ' + L("Edit plan", "প্ল্যান") + "</button></div></article>";
    }).join("");
    var cal = $("#ytCalBox");
    if (cal) {
      var rows = ytCalAll().slice().sort(function (a, b) { return String(a.d).localeCompare(String(b.d)); });
      cal.innerHTML = rows.length ? '<div class="table-wrap"><table class="os-table"><thead><tr><th>' + L("Date", "তারিখ") + "</th><th>" + L("Channel", "চ্যানেল") + "</th><th>" + L("Title", "শিরোনাম") + "</th><th>" + L("Status", "স্ট্যাটাস") + "</th><th></th></tr></thead><tbody>" +
        rows.map(function (e2) {
          var ch = (CHANNELS || []).filter(function (c) { return c.id === e2.c; })[0] || { flag: "🎬", name: e2.c };
          var s2 = (y.status && y.status[e2.s]) || { en: e2.s, bn: e2.s, c: "m" };
          return "<tr><td><b>" + fmtD(e2.d) + "</b></td><td>" + ch.flag + " " + esc(ch.name) + "</td><td>" + esc(e2.t) + '</td><td><span class="pill pill-' + s2.c + '">' + esc(L(s2.en, s2.bn)) + '</span></td><td><button class="os-x" data-cal="' + esc(e2.id) + '" aria-label="Delete">🗑</button></td></tr>';
        }).join("") + "</tbody></table></div>"
        : '<div class="empty"><b>' + L("Calendar is empty", "ক্যালেন্ডার খালি") + "</b>" + L("Add your next upload slots", "পরবর্তী আপলোড স্লট যোগ করুন") + "</div>";
    }
    var flow = $("#ytFlow");
    if (flow) flow.innerHTML = (y.flow || []).map(function (s3, i) {
      return '<div class="flow-step"><span class="fn">' + (i + 1) + "</span><b>" + esc(L(s3.t, s3.t_bn)) + "</b><small>" + esc(L(s3.d, s3.d_bn)) + "</small></div>";
    }).join("");
    var tk = $("#ytToolkit");
    if (tk) tk.innerHTML = (y.toolkit || []).map(function (g) {
      return '<div class="tool-group"><b>' + esc(L(g.t, g.t_bn)) + '</b><div class="tool-strip">' + g.n.map(function (n) {
        return '<button class="chip" data-tool="' + esc(n) + '">' + esc(n) + "</button>";
      }).join("") + "</div></div>";
    }).join("");
  }
  function openYtPlan(id) {
    var cur = ytPlanAll()[id] || ["", "", ""];
    openOsModal(L("Content plan — next 3 topics", "কনটেন্ট প্ল্যান — পরবর্তী ৩ টপিক"),
      [1, 2, 3].map(function (n) {
        return '<div class="field"><label class="label">' + L("Topic " + n, "টপিক " + n) + '</label><input class="input" id="yp' + n + '" value="' + esc(cur[n - 1] || "") + '"></div>';
      }).join(""),
      '<button class="btn btn-ghost btn-sm" data-a="mclose">' + L("Cancel", "বাতিল") + '</button><button class="btn btn-primary btn-sm" data-a="savePlan" data-id="' + esc(id) + '">' + L("Save plan", "প্ল্যান সেভ") + "</button>");
  }
  function openYtCal() {
    openOsModal(L("Add to content calendar", "কনটেন্ট ক্যালেন্ডারে যোগ"),
      '<div class="g2"><div class="field"><label class="label">' + L("Channel", "চ্যানেল") + '</label><select class="select" id="ycC">' +
      (CHANNELS || []).map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(c.name) + "</option>"; }).join("") + "</select></div>" +
      '<div class="field"><label class="label">' + L("Publish date", "প্রকাশের তারিখ") + '</label><input class="input" id="ycD" type="date"></div>' +
      '<div class="field"><label class="label">' + L("Title / topic", "শিরোনাম / টপিক") + '</label><input class="input" id="ycT" placeholder="Video title"></div>' +
      '<div class="field"><label class="label">' + L("Status", "স্ট্যাটাস") + '</label><select class="select" id="ycS"><option value="planned">Research</option><option value="scripted">Scripted</option><option value="thumb">Thumbnail</option><option value="published">Published</option></select></div></div>',
      '<button class="btn btn-ghost btn-sm" data-a="mclose">' + L("Cancel", "বাতিল") + '</button><button class="btn btn-primary btn-sm" data-a="saveCal">' + L("Add entry", "এন্ট্রি যোগ") + "</button>");
  }
  function bindYt() {
    var add = $("#ytCalAdd"); if (add) add.addEventListener("click", openYtCal);
    var grid = $("#ytHubGrid");
    if (grid) grid.addEventListener("click", function (e) {
      var b = e.target.closest("[data-plan]"); if (b) openYtPlan(b.getAttribute("data-plan"));
    });
    var cal = $("#ytCalBox");
    if (cal) cal.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cal]"); if (!b) return;
      var id = b.getAttribute("data-cal");
      var rows = ytCalAll().filter(function (r) { return r.id !== id; });
      lsSet("ytCal", rows); renderYt(); toast(L("Slot removed", "স্লট সরানো হয়েছে"));
    });
    var tk = $("#ytToolkit");
    if (tk) tk.addEventListener("click", function (e) {
      var b = e.target.closest("[data-tool]"); if (!b) return;
      var name = b.getAttribute("data-tool");
      var si = $("#toolSearch");
      if (si) { si.value = name; si.dispatchEvent(new Event("input")); }
      location.hash = "#tools";
      toast(L("Searching for ", "খুঁজছি ") + name);
    });
    document.addEventListener("click", function (e) {
      var btn = e.target.closest('.os-modal [data-a]'); if (!btn) return;
      var a = btn.getAttribute("data-a");
      if (a === "savePlan") {
        var id = btn.getAttribute("data-id");
        var plan = ytPlanAll();
        plan[id] = [($("#yp1") || {}).value, ($("#yp2") || {}).value, ($("#yp3") || {}).value].map(function (v) { return (v || "").trim(); }).filter(Boolean);
        lsSet("ytPlan", plan); closeOsModal(); renderYt(); toast(L("Plan saved", "প্ল্যান সেভ হয়েছে"));
      } else if (a === "saveCal") {
        var t = (($("#ycT") || {}).value || "").trim();
        if (!t) { toast(L("Title is required", "শিরোনাম দিন")); return; }
        var rows = ytCalAll();
        rows.push({ id: uid("yc"), c: ($("#ycC") || {}).value, d: ($("#ycD") || "").value || new Date().toISOString().slice(0, 10), t: t, s: ($("#ycS") || {}).value || "planned" });
        lsSet("ytCal", rows); closeOsModal(); renderYt(); toast(L("Slot added", "স্লট যোগ হয়েছে"));
      }
    });
  }

  /* ================= 14 · FREE AI HUB ================= */
  var FREEAI = (CONTENT.aifree && CONTENT.aifree.data) || { tools: [] };
  var faCat = "all", faQ = "", faLive = false;
  function faTable(names, h1, h2) {
    var tools = FREEAI.tools || [];
    var rows = names.map(function (n) {
      var x = tools.filter(function (t) { return t.n === n; })[0];
      if (!x) return "";
      return "<tr><td><b>" + esc(x.n) + "</b></td><td>" + esc(x.free || "—") + "</td><td>" + esc(x.best || x.d || "—") + "</td></tr>";
    }).join("");
    return '<div class="table-wrap"><table class="os-table"><thead><tr><th>Tool</th><th>' + esc(h1) + "</th><th>" + esc(h2) + "</th></tr></thead><tbody>" + rows + "</tbody></table></div>";
  }
  function renderFa() {
    var a = CONTENT.aifree || {};
    var g = $("#faGen"); if (g) g.innerHTML = faTable((a.tables && a.tables.gen) || [], L("ফ্রিতে যা পাবেন", "Free tier"), L("সেরা যেখানে", "Best for"));
    var ag = $("#faAgent"); if (ag) ag.innerHTML = faTable((a.tables && a.tables.agent) || [], L("ফ্রি সুবিধা", "Free perk"), L("মন্ত্যব / সেরা যেখানে", "Note / best for"));
    var rec = $("#faRec");
    if (rec) rec.innerHTML = (a.rec || []).map(function (r) {
      return '<div class="fr"><span class="fe">' + r.e + "</span><b>" + esc(r.t) + "</b><span>" + esc(r.d) + "</span></div>";
    }).join("");
    var st = $("#faStudio");
    if (st) st.innerHTML = (a.studio || []).map(function (s) {
      return '<div class="fs"><b>' + esc(s.t) + "</b><p>" + esc(s.d) + '</p><a class="btn btn-primary btn-sm" href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.btn) + "</a></div>";
    }).join("");
    var cats = $("#faCats");
    if (cats) {
      var seen = {}, list = [{ k: "all", n: L("সব", "All") }];
      (FREEAI.tools || []).forEach(function (t) { if (!seen[t.cat]) { seen[t.cat] = 1; list.push({ k: t.cat, n: L((a.catNames || {})[t.cat] || t.cat, (a.catNames || {})[t.cat] || t.cat) }); } });
      cats.innerHTML = list.map(function (c) {
        return '<button class="chip' + (faCat === c.k ? " active" : "") + '" data-fc="' + esc(c.k) + '">' + esc(c.n) + "</button>";
      }).join("");
    }
    var grid = $("#faGrid");
    if (grid) {
      var tools = (FREEAI.tools || []).filter(function (x) {
        var okc = faCat === "all" || x.cat === faCat;
        var okq = !faQ || (x.n + " " + (x.best || "") + " " + (x.free || "")).toLowerCase().indexOf(faQ) > -1;
        return okc && okq;
      });
      grid.innerHTML = tools.length ? tools.map(function (x) {
        return '<article class="fa-tool"><div class="ft-top"><span class="ft-ico">✨</span><b>' + esc(x.n) + '</b><span class="ft-cat pill pill-cyan">' + esc(L((a.catNames || {})[x.cat] || x.cat, (a.catNamesEn || {})[x.cat] || x.cat)) + "</span></div>" +
          '<div class="ft-free"><b>FREE:</b> ' + esc(x.free || "—") + "<br>" + esc(x.best || "") + (x.d ? "<br>" + esc(x.d) : "") + "</div>" +
          '<a class="btn btn-primary btn-sm" href="' + esc(x.url) + '" target="_blank" rel="noopener">' + L("টুলটি খুলুন ↗", "Open tool ↗") + "</a></article>";
      }).join("") : '<div class="empty" style="grid-column:1/-1"><b>' + L("কিছু পাওয়া যায়নি", "Nothing found") + "</b>" + L("অন্য নামে খুঁজুন", "Try another name") + "</div>";
      var cnt = $("#faCount"); if (cnt) cnt.textContent = (FREEAI.tools || []).length;
    }
    var status = $("#faStatus");
    if (status) status.textContent = faLive
      ? L("🟢 লাইভ ডাটা · আপডেট: ", "🟢 Live data · updated: ") + (FREEAI.updated || "-") + L(" · মোট ", " · total ") + (FREEAI.tools || []).length + L("টি টুল", " tools")
      : L("📦 সংরক্ষিত তালিকা · আপডেট: ", "📦 Cached list · updated: ") + (FREEAI.updated || "-") + L(" · মোট ", " · total ") + (FREEAI.tools || []).length + L("টি টুল", " tools");
  }
  function faFetch() {
    var rootP = location.pathname.replace(/[^/]*$/, "").replace(/designs\/$/, "");
    var urls = [rootP + "free-ai.json", "https://raw.githubusercontent.com/MIPolash-Prog/polash-ai-os-v3/main/free-ai.json"];
    (function next(i) {
      if (i >= urls.length) return;
      fetch(urls[i], { cache: "no-store" }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) {
        if (d && d.tools && d.tools.length) { FREEAI = d; faLive = true; renderFa(); }
      }).catch(function () { next(i + 1); });
    })(0);
  }
  function bindFa() {
    var cats = $("#faCats");
    if (cats) cats.addEventListener("click", function (e) {
      var b = e.target.closest("[data-fc]"); if (!b) return;
      faCat = b.getAttribute("data-fc"); renderFa();
    });
    var s = $("#faSearch");
    if (s) s.addEventListener("input", function () { faQ = this.value.trim().toLowerCase(); renderFa(); });
  }

  /* ================= 15 · AI AUTOMATION HUB ================= */
  var AUTO = function () { return lsGet("automation", { backend: "http://localhost:8787", webhook: "" }); };
  function stagesHtml(list, step) {
    return list.map(function (s, i) {
      return '<span class="stage' + (i < step ? " done on" : i === step ? " on" : "") + '"><i></i> ' + esc(s) + "</span>";
    }).join("");
  }
  var seoTimer = null, seoTarget = "";
  function runSeoAudit() {
    var target = (($("#seoaTarget") || {}).value || "").trim();
    if (!target) { toast(L("Enter a keyword or URL first", "আগে কীওয়ার্ড বা URL দিন")); return; }
    var stages = lang === "bn" ? CONTENT.automation.stages_bn : CONTENT.automation.stages;
    seoTarget = target;
    var step = 0;
    var box = $("#seoaStages"), out = $("#seoaOut");
    var tick = function () {
      if (box) box.innerHTML = stagesHtml(stages, step);
      if (out) out.innerHTML = '<div class="label">' + L("পাইপলাইন চলছে…", "Pipeline running…") + "</div>";
      step++;
      if (step > stages.length) {
        clearInterval(seoTimer); seoTimer = null;
        renderSeoGap(seoTarget);
      }
    };
    if (seoTimer) clearInterval(seoTimer);
    tick();
    seoTimer = setInterval(tick, 460);
  }
  function renderSeoGap(target) {
    var kw = target.replace(/^https?:\/\//, "").replace(/\/.*$/, "").replace(/^www\./, "") || target;
    var rows = [
      ["best " + kw + " services", 72, "High", "Missing"],
      [kw + " pricing guide", 64, "High", "Thin"],
      ["how to choose " + kw + " agency", 58, "Medium", "Missing"],
      [kw + " case study results", 51, "Medium", "Thin"],
      [kw + " vs competitors", 47, "Medium", "Missing"],
      [kw + " checklist 2026", 43, "Low", "Outdated"]
    ];
    var out = $("#seoaOut"); if (!out) return;
    out.innerHTML = '<div class="label">' + L("কনটেন্ট ঘাটতি বিশ্লেষণ — টার্গেট: ", "Content gap analysis — target: ") + esc(target) + "</div>" +
      '<div class="table-wrap"><table class="os-table"><thead><tr><th>' + L("কীওয়ার্ড সুযোগ", "Keyword opportunity") + "</th><th>Gap</th><th>Intent</th><th>" + L("স্ট্যাটাস", "Status") + "</th></tr></thead><tbody>" +
      rows.map(function (r) {
        return "<tr><td>" + esc(r[0]) + '</td><td><b style="color:var(--gold)">' + r[1] + "</b></td><td>" + r[2] + '</td><td><span class="pill pill-mute">' + r[3] + "</span></td></tr>";
      }).join("") + "</tbody></table></div>" +
      '<div class="auto-note">' + L("ডেমো বিশ্লেষণ — আসল ডাটার জন্য <b>server/server.js</b> চালু করুন।", "Demo analysis — run <b>server/server.js</b> for live data.") + "</div>";
  }
  function renderAuto() {
    var cfg = AUTO();
    var wh = $("#seoaWebhook"); if (wh && cfg.webhook) wh.value = cfg.webhook;
    var ep = $("#cgEndpoint"); if (ep && cfg.backend) ep.value = cfg.backend + "/api/codegen";
    var t = $("#intTable");
    if (t) t.innerHTML = "<thead><tr><th>File</th><th>Purpose</th></tr></thead><tbody>" +
      (CONTENT.automation.integration || []).map(function (r) { return "<tr><td><b>" + esc(r.f) + "</b></td><td>" + esc(r.p) + "</td></tr>"; }).join("") + "</tbody>";
    var chips = $("#vidChips");
    if (chips) chips.innerHTML = (CONTENT.automation.videoSteps || []).map(function (s) { return '<span class="stage" data-vs="' + esc(s) + '"><i></i> ' + esc(s) + "</span>"; }).join("");
  }
  function hookSend(ctx) {
    var url = (ctx === "lead" ? "" : (($("#seoaWebhook") || {}).value || "")) || AUTO().webhook || "";
    if (!url) { toast(L("একটি n8n / Make webhook URL সেভ করুন", "Set an n8n / Make webhook URL first")); return; }
    var payload = ctx === "lead"
      ? { event: "seo.lead.audit", url: (($("#seoFormUrl") || {}).value || ""), name: (($("#seoFormName") || {}).value || ""), email: (($("#seoFormEmail") || {}).value || ""), source: "polash-ai-os-v3" }
      : { event: "seo.audit.request", target: (($("#seoaTarget") || {}).value || ""), source: "polash-ai-os-v3" };
    fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) })
      .then(function (r) { toast(L("ওয়েবহুক পাঠানো হয়েছে (", "Webhook delivered (") + r.status + ")"); })
      .catch(function () { toast(L("ওয়েবহুক ব্যর্থ — URL / CORS দেখুন", "Webhook failed — check URL / CORS")); });
  }
  function autoSave() {
    var cfg = AUTO();
    cfg.webhook = (($("#seoaWebhook") || {}).value || "").trim();
    var epv = (($("#cgEndpoint") || {}).value || "").trim();
    if (epv) cfg.backend = epv.replace(/\/api\/codegen$/, "");
    lsSet("automation", cfg);
    toast(L("কনফিগ সেভ হয়েছে", "Config saved"));
  }
  function cgRun() {
    var task = (($("#cgTask") || {}).value || "").trim();
    if (!task) { toast(L("আগে কোড টাস্ক লিখুন", "Describe the code task first")); return; }
    var ep = (($("#cgEndpoint") || {}).value || "").trim();
    var payload = { model: (($("#cgModel") || {}).value || ""), task: task, repo: "polash-ai-os-v3", mode: "autonomous" };
    var out = $("#cgOut");
    if (out) out.innerHTML = '<div class="label">POST ' + esc(ep) + '</div><pre class="json-box">' + esc(JSON.stringify(payload, null, 2)) + "</pre>" +
      '<div class="auto-note">' + L("বয়লারপ্লেট: <b>server/server.js</b> → POST /api/codegen। <b>node server/server.js</b> চালু করলে লাইভ।", "Boilerplate: <b>server/server.js</b> → POST /api/codegen. Run <b>node server/server.js</b> to go live.") + "</div>";
    fetch(ep, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) })
      .then(function (r) { return r.json(); })
      .then(function (d) { if (out) out.innerHTML += '<div class="label" style="margin-top:8px">Response</div><pre class="json-box">' + esc(JSON.stringify(d, null, 2)) + "</pre>"; })
      .catch(function () { toast(L("ব্যাকএন্ড অফলাইন — পেলোড প্রস্তুত (server/server.js)", "Backend offline — payload ready (server/server.js)")); });
  }
  function vidRun() {
    var topic = (($("#vidTopic") || {}).value || "").trim();
    if (!topic) { toast(L("আগে ভিডিও টপিক দিন", "Enter a video topic first")); return; }
    var job = { id: "VID-" + Date.now().toString(36).toUpperCase(), provider: (($("#vidTpl") || {}).value || ""), topic: topic, steps: CONTENT.automation.videoSteps, status: "queued" };
    var out = $("#vidOut");
    if (out) out.innerHTML = '<div class="label">' + L("ভিডিও জব তৈরি — ", "Video job created — ") + esc(job.id) + '</div><pre class="json-box">' + esc(JSON.stringify(job, null, 2)) + "</pre>" +
      '<div class="auto-note">' + L("প্লেসহোল্ডার ওয়ার্কফ্লো — <b>server/server.js</b> → POST /api/video-job।", "Placeholder workflow — wire <b>server/server.js</b> → POST /api/video-job.") + "</div>";
    var i = 0;
    var st = $$("#vidChips .stage");
    st.forEach(function (s) { s.classList.remove("on", "done"); });
    var iv = setInterval(function () {
      if (i > 0 && st[i - 1]) { st[i - 1].classList.remove("on"); st[i - 1].classList.add("done"); }
      if (i < st.length) { st[i].classList.add("on"); i++; }
      else clearInterval(iv);
    }, 420);
    toast(L("ভিডিও জব কিউ হয়েছে", "Video job queued"));
  }
  function leadRun() {
    var url = (($("#seoFormUrl") || {}).value || "").trim();
    if (!url) { toast(L("ওয়েবসাইট URL দিন", "Website URL is required")); return; }
    var stages = L(["Fetch HTML", "Parse on-page", "Score issues", "Draft report"], ["HTML ফেচ", "অন-পেজ পার্স", "সমস্যা স্কোর", "রিপোর্ট খসড়া"]);
    var step = 0;
    var box = $("#seoFormStages");
    var iv = setInterval(function () {
      if (box) box.innerHTML = stagesHtml(stages, step);
      step++;
      if (step > stages.length) {
        clearInterval(iv);
        var report = {
          url: url, lead: { name: (($("#seoFormName") || {}).value || ""), email: (($("#seoFormEmail") || {}).value || "") },
          score: 71, grade: "B",
          issues: ["Title tags missing on 3 pages", "Meta descriptions thin on blog", "No FAQ schema", "LCP 3.1s on mobile"],
          next: "n8n drafts the email report → send within 24h", generated: new Date().toISOString()
        };
        var out = $("#seoFormOut"); if (out) out.textContent = JSON.stringify(report, null, 2);
        toast(L("রিপোর্ট খসড়া হয়েছে", "Report drafted"));
      }
    }, 430);
  }
  function leadCopy() {
    var out = $("#seoFormOut");
    osCopy(out ? out.textContent : "", L("JSON কপি হয়েছে", "JSON copied"));
  }
  function bindAuto() {
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-act]"); if (!b) return;
      var a = b.getAttribute("data-act");
      if (a === "seoRun") runSeoAudit();
      else if (a === "hookSend") hookSend(b.getAttribute("data-ctx"));
      else if (a === "autoSave") autoSave();
      else if (a === "cgRun") cgRun();
      else if (a === "vidRun") vidRun();
      else if (a === "leadRun") leadRun();
      else if (a === "leadCopy") leadCopy();
    });
  }

  /* ================= 16 · SMART STUDIO ================= */
  var KB_KEY = "paos_kanban_v1";
  function kbLoad() { return rawGet(KB_KEY, { todo: [], doing: [], done: [] }); }
  function kbSave(s) { rawSet(KB_KEY, s); }
  function renderKb() {
    var host = $("#kbBoard"); if (!host) return;
    var s = kbLoad();
    var cols = [["todo", L("📝 To Do", "📝 করণীয়")], ["doing", L("⏳ Doing", "⏳ চলছে")], ["done", L("✅ Done", "✅ হয়েছে")]];
    host.innerHTML = cols.map(function (c) {
      var items = (s[c[0]] || []).map(function (t, i) {
        return '<div class="kb-item">' + esc(t) + '<div class="kb-acts">' +
          (c[0] !== "todo" ? '<button data-kb="mv" data-col="' + c[0] + '" data-i="' + i + '" data-dir="-1" title="Left">←</button>' : "") +
          (c[0] !== "done" ? '<button data-kb="mv" data-col="' + c[0] + '" data-i="' + i + '" data-dir="1" title="Right">→</button>' : "") +
          '<button data-kb="del" data-col="' + c[0] + '" data-i="' + i + '" title="Delete">✕</button></div></div>';
      }).join("");
      return '<div class="kb-col"><h5>' + esc(c[1]) + "</h5>" + items +
        '<input class="kb-add" data-kbadd="' + c[0] + '" placeholder="+ ' + L("add", "যোগ") + '" aria-label="Add card"></div>';
    }).join("");
  }
  var pomoTimer = null;
  function pomoState() { return lsGet("focus", { running: false, endsAt: null, mode: "work" }); }
  function pomoSave(s) { lsSet("focus", s); }
  function pomoRemaining() {
    var f = pomoState();
    if (!f.running || !f.endsAt) return (f.mode === "break" ? 5 : 25) * 60;
    return Math.max(0, Math.round((f.endsAt - Date.now()) / 1000));
  }
  function pomoRender() {
    var el = $("#pomoShow"); if (!el) return;
    var r = pomoRemaining();
    el.textContent = String(Math.floor(r / 60)).padStart(2, "0") + ":" + String(r % 60).padStart(2, "0");
    var f = pomoState();
    var tg = $("#pomoToggle"); if (tg) tg.textContent = f.running ? L("Pause", "থামুন") : L("Start", "শুরু");
    $$("#pomoModes .chip").forEach(function (c) { c.classList.toggle("active", c.getAttribute("data-mode") === f.mode); });
    if (f.running && !pomoTimer) pomoTimer = setInterval(pomoTick, 500);
    if (!f.running && pomoTimer) { clearInterval(pomoTimer); pomoTimer = null; }
  }
  function pomoTick() {
    var f = pomoState();
    if (!f.running) { pomoRender(); return; }
    if (f.endsAt && Date.now() >= f.endsAt) {
      f.running = false; f.endsAt = null; pomoSave(f);
      toast(f.mode === "break" ? L("ব্রেক শেষ — কাজে ফিরুন!", "Break over — back to work!") : L("২৫ মিনিট ফোকাস সম্পন্ন! 🍅", "25-minute focus complete! 🍅"));
      pomoRender(); return;
    }
    pomoRender();
  }
  function pomoToggle() {
    var f = pomoState();
    if (f.running) { f.running = false; f.endsAt = null; toast(L("টাইমার থামা", "Timer paused")); }
    else {
      f.running = true;
      f.endsAt = Date.now() + (f.mode === "break" ? 5 : 25) * 60000;
      toast(f.mode === "break" ? L("৫ মিনিট ব্রেক শুরু", "5-minute break started") : L("২৫ মিনিট ফোকাস শুরু", "25-minute focus started"));
    }
    pomoSave(f); pomoRender();
  }
  function quoteCalc() {
    var pages = Math.max(1, parseInt((($("#qPages") || {}).value || "1"), 10) || 1);
    var seo = ($("#qSeo") || {}).checked, rush = ($("#qRush") || {}).checked;
    var total = pages * 120 + (seo ? 250 : 0);
    if (rush) total = Math.round(total * 1.4);
    var out = $("#qTotal"); if (out) out.textContent = "$" + total;
    var msg = "Hello Polash! I need a website: " + pages + " page(s)" + (seo ? ", with SEO setup" : "") + (rush ? ", rush delivery" : "") + ". Estimated budget: $" + total + ". Please share next steps.";
    var wa = $("#qWa"); if (wa) wa.href = "https://wa.me/8801723328481?text=" + encodeURIComponent(msg);
  }
  function bindStudio() {
    var kb = $("#kbBoard");
    if (kb) {
      kb.addEventListener("click", function (e) {
        var b = e.target.closest("[data-kb]"); if (!b) return;
        var s = kbLoad(), col = b.getAttribute("data-col"), i = Number(b.getAttribute("data-i")), a = b.getAttribute("data-kb");
        if (a === "del") { s[col].splice(i, 1); }
        else if (a === "mv") {
          var dir = Number(b.getAttribute("data-dir"));
          var order = ["todo", "doing", "done"];
          var ni = order.indexOf(col) + dir;
          if (ni >= 0 && ni < order.length) { var it = s[col].splice(i, 1)[0]; s[order[ni]].push(it); }
        }
        kbSave(s); renderKb();
      });
      kb.addEventListener("keydown", function (e) {
        if (e.key !== "Enter") return;
        var inp = e.target.closest("[data-kbadd]"); if (!inp) return;
        e.preventDefault();
        var v = inp.value.trim(); if (!v) return;
        var s = kbLoad(); var col = inp.getAttribute("data-kbadd");
        s[col] = s[col] || []; s[col].push(v);
        kbSave(s); renderKb();
        var again = kb.querySelector('[data-kbadd="' + col + '"]'); if (again) again.focus();
      });
    }
    var pt = $("#pomoToggle"); if (pt) pt.addEventListener("click", pomoToggle);
    var pr = $("#pomoReset");
    if (pr) pr.addEventListener("click", function () { pomoSave({ running: false, endsAt: null, mode: pomoState().mode }); pomoRender(); });
    var pm = $("#pomoModes");
    if (pm) pm.addEventListener("click", function (e) {
      var c = e.target.closest("[data-mode]"); if (!c) return;
      pomoSave({ running: false, endsAt: null, mode: c.getAttribute("data-mode") });
      pomoRender();
    });
    ["qPages", "qSeo", "qRush"].forEach(function (id) {
      var el = $("#" + id); if (el) el.addEventListener("input", quoteCalc);
    });
  }

  /* ================= 17 · SETTINGS ================= */
  var deferredPrompt = null;
  function osStorageKeys() {
    var keys = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && (k.indexOf("paos:") === 0 || k.indexOf("pao-") === 0 || k.indexOf("paos_") === 0)) keys.push(k);
      }
    } catch (e) {}
    return keys;
  }
  function storageInfo() {
    var bytes = 0, count = 0;
    osStorageKeys().forEach(function (k) {
      bytes += (k.length + (localStorage.getItem(k) || "").length) * 2; count++;
    });
    return { bytes: bytes, count: count };
  }
  function renderSet() {
    var st = storageInfo(), quota = 5 * 1024 * 1024;
    var pct = Math.min(100, Math.round(st.bytes / quota * 1000) / 10);
    var bar = $("#stBar"); if (bar) bar.style.width = pct + "%";
    var meta = $("#stMeta"); if (meta) meta.textContent = fmtB(st.bytes) + " · " + st.count + " " + L("records", "রেকর্ড");
    var note = $("#stNote"); if (note) note.textContent = L("আনুমানিক ", "Approx. ") + pct + "% " + L("of a typical 5 MB browser quota", "of a typical 5 MB browser quota");
    var last = Number(lsGet("lastBackup", 0)) || 0;
    var sl = $("#stLast"); if (sl) sl.textContent = last ? new Date(last).toLocaleString(lang === "bn" ? "bn-BD" : "en-GB") : L("No backup yet — export one now", "এখনো ব্যাকআপ নেই — এখনই এক্সপোর্ট করুন");
    var tn = $("#setThemeNow"); if (tn) tn.textContent = theme === "light" ? L("Light mode", "লাইট মোড") : L("Dark mode", "ডার্ক মোড");
    var ln = $("#setLangNow"); if (ln) ln.textContent = lang === "bn" ? "বাংলা" : "English";
    var lb = $("#setLang"); if (lb) lb.textContent = lang === "bn" ? "English" : "বাংলা";
    var mo = $("#setMotion"); if (mo) mo.checked = root.getAttribute("data-motion") === "off";
    var net = navigator.onLine !== false;
    var nn = $("#stNet"); if (nn) nn.textContent = net ? L("Online — everything in sync", "অনলাইন — সব সিঙ্কে") : L("Offline — local data still works", "অফলাইন — লোকাল ডাটা চলবে");
    var np = $("#stNetPill"); if (np) { np.textContent = net ? "● Online" : "● Offline"; np.className = "chip" + (net ? "" : " active"); }
    var ins = $("#stInstall"); if (ins) ins.hidden = !deferredPrompt;
  }
  function paosExport() {
    var data = {};
    osStorageKeys().forEach(function (k) {
      try { data[k] = JSON.parse(localStorage.getItem(k)); } catch (e) { data[k] = localStorage.getItem(k); }
    });
    var payload = { app: "polash-ai-os-v3", exported: new Date().toISOString(), data: data };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = "polash-ai-os-backup-" + new Date().toISOString().slice(0, 10) + ".json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    lsSet("lastBackup", Date.now());
    renderSet();
    toast(L("ব্যাকআপ ডাউনলোড হয়েছে", "Backup downloaded"));
  }
  function paosImport(file) {
    var fr = new FileReader();
    fr.onload = function () {
      try {
        var obj = JSON.parse(fr.result);
        var data = obj && obj.data ? obj.data : obj;
        var n = 0;
        Object.keys(data).forEach(function (k) {
          if (k.indexOf("paos:") === 0 || k.indexOf("pao-") === 0 || k.indexOf("paos_") === 0) {
            var v = data[k];
            localStorage.setItem(k, typeof v === "string" ? v : JSON.stringify(v));
            n++;
          }
        });
        toast(n + " " + L("টি রেকর্ড ফিরে এসেছে", " records restored"));
        renderVault(); renderWs(); renderYt(); renderKb(); renderSet();
      } catch (e) { toast(L("ফাইলটি পড়া যায়নি", "Could not read that file")); }
    };
    fr.readAsText(file);
  }
  function bindSet() {
    var t = $("#setTheme"); if (t) t.addEventListener("click", function () { var b = $("#themeBtn"); if (b) b.click(); renderSet(); });
    var l = $("#setLang"); if (l) l.addEventListener("click", function () { var b = $("#langBtn"); if (b) b.click(); renderSet(); });
    var m = $("#setMotion");
    if (m) m.addEventListener("change", function () {
      root.setAttribute("data-motion", this.checked ? "off" : "on");
      try { localStorage.setItem("pao-motion", this.checked ? "off" : "on"); } catch (e) {}
      toast(this.checked ? L("Reduced motion on", "মোশন কমানো হয়েছে") : L("Animations on", "অ্যানিমেশন চালু"));
    });
    var k = $("#setKeys");
    if (k) k.addEventListener("click", function () {
      openOsModal(L("কীবোর্ড শর্টকাট", "Keyboard shortcuts"),
        '<div class="keys-grid">' + [
          ["Ctrl/⌘ + K", L("কমান্ড প্যালেট", "Command palette")],
          ["/", L("দ্রুত খোঁজ", "Quick find")],
          ["Esc", L("বন্ধ করুন", "Close")],
          ["Enter", L("প্যালেটে খুলুন", "Open in palette")],
          ["Ctrl + ⇧ + P", L("ফোকাস টাইমার (স্টুডিও)", "Focus timer (studio)")],
          ["↑ ↓", L("প্যালেট নেভিগেট", "Navigate palette")]
        ].map(function (r) { return '<div class="key-row"><span>' + r[1] + "</span><kbd>" + r[0] + "</kbd></div>"; }).join("") + "</div>");
    });
    var ex = $("#stExport"); if (ex) ex.addEventListener("click", paosExport);
    /* ---- Live AI backend settings ---- */
    var aiIn = $("#setAiUrl");
    if (aiIn) {
      var aiStat = $("#setAiStatus");
      var aiMsg = function (s, c) { if (aiStat) { aiStat.textContent = s; aiStat.style.color = c || ""; } };
      var aiNorm = function (v) { return v.trim().replace(/\/+$/, ""); };
      try { var aiSaved = (localStorage.getItem("paos:aiBackend") || "").trim(); if (aiSaved) aiIn.value = aiSaved; } catch (e) {}
      if (aiIn.value) aiMsg(L("Connected", "সংযুক্ত"), "var(--cyan)");
      $("#setAiSave").addEventListener("click", function () {
        var v = aiNorm(aiIn.value);
        if (v && !/^https:\/\//.test(v) && !/^http:\/\/(localhost|127\.0\.0\.1)/.test(v)) { aiMsg(L("URL must start with https://", "লিংকটি https:// দিয়ে শুরু হতে হবে"), "#f87171"); return; }
        try { if (v) localStorage.setItem("paos:aiBackend", v); else localStorage.removeItem("paos:aiBackend"); } catch (e) {}
        setAsstStatus();
        aiMsg(v ? L("Saved — now press Test", "সেভ হয়েছে — এবার টেস্ট চাপুন") : L("Cleared — local answers only", "মুছে ফেলা হয়েছে — এখন লোকাল উত্তর চলবে"), v ? "var(--cyan)" : "");
      });
      $("#setAiTest").addEventListener("click", function () {
        var v = aiNorm(aiIn.value);
        if (!v) { aiMsg(L("Paste a Worker URL first", "আগে Worker লিংক দিন"), "#f87171"); return; }
        aiMsg(L("Testing…", "পরীক্ষা চলছে…"), "");
        var btn = this; btn.disabled = true;
        var ctrl = new AbortController(); var to = setTimeout(function () { ctrl.abort(); }, 20000);
        fetch(v + "/chat", { method: "POST", signal: ctrl.signal, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: "ping", lang: "en", history: [] }) })
          .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
          .then(function (d) { clearTimeout(to); btn.disabled = false; aiMsg(d && d.reply ? L("Connected — live AI is working", "সংযুক্ত — লাইভ AI কাজ করছে") : L("Connected but odd reply", "সংযুক্ত, কিন্তু উত্তর অদ্ভুত"), "var(--cyan)"); })
          .catch(function () { clearTimeout(to); btn.disabled = false; aiMsg(L("Failed — check the URL and the Worker deploy", "ব্যর্থ — লিংক ও Worker ডিপ্লয় দেখুন"), "#f87171"); });
      });
      $("#setAiClear").addEventListener("click", function () {
        try { localStorage.removeItem("paos:aiBackend"); } catch (e) {}
        aiIn.value = ""; setAsstStatus();
        aiMsg(L("Cleared — local answers only", "মুছে ফেলা হয়েছে — এখন লোকাল উত্তর চলবে"), "");
      });
    }
    var im = $("#stImport");
    if (im) im.addEventListener("change", function () { if (this.files && this.files[0]) paosImport(this.files[0]); this.value = ""; });
    var er = $("#stErase");
    if (er) er.addEventListener("click", function () {
      if (!confirm(L("সব লোকাল ডাটা মুছে ফেলবেন? এটি ফেরানো যাবে না।", "Erase ALL local data? This cannot be undone."))) return;
      osStorageKeys().forEach(function (k2) { localStorage.removeItem(k2); });
      try { localStorage.removeItem("paos_kanban_v1"); localStorage.removeItem("pao-motion"); } catch (e) {}
      toast(L("ডাটা মুছে ফেলা হয়েছে", "Data erased"));
      setTimeout(function () { location.reload(); }, 600);
    });
    var ins = $("#stInstall");
    if (ins) ins.addEventListener("click", function () {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function () { deferredPrompt = null; renderSet(); });
    });
    window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferredPrompt = e; renderSet(); });
    window.addEventListener("appinstalled", function () { deferredPrompt = null; renderSet(); toast(L("অ্যাপ ইনস্টল হয়েছে", "App installed")); });
    window.addEventListener("online", renderSet);
    window.addEventListener("offline", renderSet);
  }

  /* ================= init (ported sections) ================= */
  bindVault(); bindWs(); bindYt(); bindFa(); bindAuto(); bindStudio(); bindSet();
  renderVault(); renderWs(); renderYt(); renderFa(); renderAuto(); renderKb(); pomoRender(); renderSet(); quoteCalc();
  faFetch();
  try { if (localStorage.getItem("pao-motion") === "off") root.setAttribute("data-motion", "off"); } catch (e) {}
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    var swRoot = location.pathname.replace(/[^/]*$/, "").replace(/designs\/$/, "");
    navigator.serviceWorker.register(swRoot + "sw.js").catch(function () {});
  }

  /* ---------------- Init ---------------- */
  var yr = $("#year");
  if (yr) yr.textContent = new Date().getFullYear();
  applyTheme();
  applyLang();
  setAsstStatus();
  setTimeout(function () { $$(".reveal").forEach(function (el) { el.classList.add("in"); }); }, 1200);
})();
