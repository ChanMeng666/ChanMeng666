<!-- GENERATED from linkedin-profile.json by scripts/build-linkedin-md.mjs — DO NOT EDIT BY HAND. -->
<!-- Source of truth is data/profile/*.yaml — edit the shard, then npm run build:linkedin. -->

# LinkedIn — Projects

## 1. a11y-loop — Accessibility Checked Where the Code Is Written, Not After

**Associated with:** ArchCanvas

```
Accessibility usually arrives too late: someone audits a finished product and files bugs against work that is already done. a11y-loop moves the check to the moment the code is written. It is a Claude Code skill plus a CLI that gets AI coding agents writing accessible UI by default, then proves what it can prove by driving Playwright and axe-core against WCAG 2.2 AA across the states the agent actually built.

What it refuses to claim matters as much as what it checks. Only 17 of the 55 WCAG 2.2 A/AA success criteria have any automated rule at all, so every run publishes an explicit "could not check" list. A green result is never allowed to imply compliance, and the tool states in writing that automation does not replace testing with disabled people.

• Built in the week before the Aotearoa AI Hackathon Festival 2026, where My Life My Voice — a disability-led New Zealand organisation — had set "Accessible UI Generation for Developers" as a challenge.
• With the competition closed and nothing left to win, I sent the finished MIT-licensed project to them unsolicited: a free walkthrough offered, and a roadmap open to feedback from disabled testers.
• On 4 September 2026 their CTO, Timothy Young, validated it in a live walkthrough. His verdict, hedge included: it "won't do the entire job, but it looks like it will be a big help." Afterwards he told me My Life My Voice will adopt it and promote it within its development team.
• The line I keep is from the person who wrote the brief. Vibe-coding tools, he said, can be asked to follow the accessibility guidelines and will do "an okay job" — but "what we really needed was a tool for programmers." That is this project's whole thesis, reached independently by the author of the problem.

Stack: JavaScript (Node.js), Playwright, axe-core 4.12, Claude Code Agent Skills, npm.
```

**Skills:** Web Accessibility, WCAG 2.2, Playwright, axe-core, JavaScript, Claude Code Agent Skills, CLI Development

## 2. Eatropolis — Auckland Culinary Festival Platform (Chow Luck Club × Tātaki Auckland Unlimited)

**Dates:** May 2026 – Present
**Other contributors:** yes

```
The official event website for Eatropolis — Auckland's award-winning culinary festival, at Shed 10 on Queens Wharf on 10 October 2026. Visitors buy tickets, browse the chef lineup, read the programme, and can ask a streaming AI host on the page for guidance instead of digging through nav.

Solo-built freelance commission under a signed 4 May 2026 agreement with Chow Luck Club Ltd (Director Bee Keng Koh; PM Armand Bentigan). Event partner: Tātaki Auckland Unlimited (Auckland Council).

• Engineered for 1,000 concurrent visitors under k6 load testing per contract.
• Built to NZ Government Web Accessibility Standard 1.2 (WCAG 2.2 AA), as the contract required for Tātaki Auckland Unlimited's review before each launch phase.
• Streaming OpenAI chat + Whisper + TTS gated behind Cloudflare Turnstile and per-IP KV rate-limiting.
• GitHub-as-CMS so the non-technical client edits MDX directly in-browser via one-click web-editor links.
• All 115 build-phase commits mine, in a nine-day contracted build.
• Handed over with a recorded training session: the client's project manager has maintained the site himself since launch.

Stack: Next.js 16, OpenNext-on-Cloudflare-Workers, Drizzle + Neon Postgres, Resend, OpenAI streaming.
```

**Skills:** Next.js, Cloudflare Pages / Workers, OpenNext, Drizzle ORM, Neon Postgres, OpenAI API

## 3. ArchLang — A Programming Language I Invented That Compiles to Professional Floor Plans

**Dates:** Jun 2026 – Present

```
ArchLang is a programming language I designed for architecture: you write a floor plan as code — walls, rooms, doors, windows, fixtures, dimensions — and it compiles to deterministic, professional SVG (also DXF, PDF, PNG, text). Think Typst or LaTeX, but for building plans instead of documents.

• Hand-written lexer + recursive-descent parser in pure TypeScript with zero runtime dependencies — the same compiler runs in Node and in the browser.
• Exports structured diagnostics instead of throwing, with lint / describe / repair pipelines for architectural-soundness checking and circulation analysis.
• Ships a CLI with JSON output built for AI agents, plus VS Code / LSP tooling and a live browser playground.
• People found it: 434 GitHub stars and 42 forks by 18 December 2026, a Show HN with 274 points and 70 comments, App Developer Magazine's App of the Day, and listings in the ChatGPT app directory, the Claude Connectors Directory and the official MCP Registry.
• Others build on it: 12 outside GitHub projects use ArchLang, among them a published npm floor-plan widget and a Revit add-in that bundles the compiler, and 13 of 14 outside pull requests have been merged.
• Published to npm as @chanmeng666/archlang with its own documentation site. A separate package, @chanmeng666/archlang-3d, raises the same source into a 3D preview — walls, openings, floors, stairs and furniture — and the playground switches to it with Plan | 3D.

Stack: TypeScript, Node.js, Vite, CodeMirror 6, LSP, Vitest.
```

**Skills:** TypeScript, Programming Language Design, Node.js, Compiler Design, Language Server Protocol (LSP), CodeMirror, Vitest

## 4. ArchCanvas — AI Design Agent for Architects That Productizes ArchLang

**Dates:** Jun 2026 – Present

```
ArchCanvas turns my ArchLang language into a product for architects. Describe a brief (or drop in reference images) and it designs one dimensioned floor plan through the ArchLang compiler and GPT-5.6 orchestration, checks it, and shows it in a 3D preview you can orbit and step inside. Then you refine it by talking, for free, on an infinite zoomable canvas with an AI review mode that leaves anchored findings you can fix in one click.

• Sister product to my ArchLang language — consumes @chanmeng666/archlang as a package, so it produces editable parametric plans, not just images.
• A stranger can start a design before signing up; a one-step account (Google or an emailed code) keeps it.
• AI review mode surfaces anchored findings directly on the canvas with one-click "have AI fix".
• Refinement mutates the plan in place — edits and parametric tweaks never regenerate it from scratch.
• Earlier I built a grounded GPT Image rendering chain; I retired it in favour of the 3D preview.

Stack: Next.js, React 19, Vercel AI SDK + OpenAI (GPT-5.6), @chanmeng666/archlang + archlang-3d, Neon Postgres + Drizzle, Stripe, Cloudflare R2.
```

**Skills:** Vercel AI SDK, AI Agent Architecture, Next.js, React, OpenAI API, Neon Postgres, Drizzle ORM, Stripe, Cloudinary

## 5. echook — Audio Notification Hooks for Claude Code / Cursor / Codex CLI

**Dates:** Nov 2025 – Present

```
echook adds audio cues to AI coding assistants so you stop staring at the terminal waiting for them to finish. Thirty-nine hook events — task started, permission needed, build failed, agent stopped, rate-limit hit, context nearing 100% — each play a sound and optionally fire Slack / Discord / Teams / ntfy webhooks. Same product on Claude Code, Cursor IDE, and Codex CLI. Install via natural language ("install echook with the Focus Flow theme").

• 62 releases, 795 tests on triple-platform CI (Ubuntu / Windows / macOS × Python 3.9 / 3.12 / 3.13). 39 hook events plus 47 separately switchable matcher variants, 2 themes.
• Context-window status line with live quota bars — see remaining budget without alt-tabbing.
• Explicitly preserved as the author's IP in the Engram Architect Cohort Engagement Letter (9 May 2026); Engram is in Anthropic's Partner Network.
• Sister repo film-echook-first: 88.7-second product film built in React + Remotion + AI-generated audio — zero Premiere, zero voice actors.

Stack: Python 3.9+, Claude Code Plugin SDK, ElevenLabs TTS, webhooks, GitHub Actions CI.
```

**Skills:** Claude Code Plugins, Cursor IDE Hooks, Codex CLI Integration, Python (Programming Language), ElevenLabs TTS, Webhooks, GitHub Actions

## 6. She Sharp Member Platform — AI Mentor Matching with Human Approval for a NZ Women-in-STEM Charity

**Dates:** Jul 2025 – Sep 2026
**Associated with:** She Sharp
**Other contributors:** yes

```
The member-lifecycle platform that now runs She Sharp — a New Zealand women-in-tech charity (charitable trust CC57025; 96+ events since 2014). Its centre is a mentor-matching engine: AI scores each pair and a human approves every match before it is made. Members browse events and pay through Stripe; the volunteer team gets automated Slack digests instead of doing it by hand. The charity has paused mentorship applications since June 2026; the engine stays in place for re-opening.

• AI mentor–mentee matcher: GPT-4o-mini scoring pairs across five weighted dimensions (Skill 35%, Goal 30%, MBTI 15%, Industry 10%, Logistics 10%) with explainable reasons and a rule-based fallback; admin as final gate.
• 1,381 commits and 251 merged PRs across 13.3 months, 94.5% of all lines added mine. Lesley Gao contributed 151 commits and 43 PRs alongside me.
• Slack ecosystem: weekly stats digest, NZ funding-opportunities crawler over six government sources, Claude Code skill that publishes new events with one dry-run-default command.

Stack: Next.js 15, Drizzle + Neon Postgres, NextAuth 5, Stripe, Slack, Vercel.
```

**Skills:** AI Matching Systems, Drizzle ORM, Next.js, Neon Postgres, NextAuth, Stripe, Slack API, Vercel

## 7. FemTech Weekend Gen-2 Platform — Docusaurus + Drizzle on Cloudflare Pages

**Dates:** Mar 2025 – Present
**Other contributors:** yes

```
The official site and submissions hub for FemTech Weekend — China's first women's-health-technology organisation — which delivered Shanghai Summit 2026 (June 22–25). Its 33 speakers were headlined by Ida Tin, the Clue co-founder who coined the term "FemTech" in 2016.

Gen-2 was a deliberate rewrite from Next.js to Docusaurus because the founder valued how articles are presented and how easily they can be searched. Visitors today read original research reports (FemTech Market Map for Greater China; FemmeHealth Ventures Alliance), browse the speaker programme, and submit pitches and programme entries for review (speaker applications closed once the line-up was full); ecosystem partnership requests go to the team's Notion.

• 538 of 570 commits mine (94.4%) from May 2025 to July 2026; the rest are the founder's content edits.
• Bilingual EN / CN from day one — the non-technical founder Zhu Yihan edits the live site directly.
• 16 Cloudflare Pages Functions (~5,373 LOC) replace a separate backend; submissions + email + admin review run on edge serverless.

Stack: Docusaurus 3.9, React 18, Drizzle + Neon Postgres, Cloudflare Pages, Resend, Notion API.
```

**Skills:** Bilingual Web Development, Cloudflare Pages / Workers, Docusaurus, React, Drizzle ORM, Neon Postgres, Notion API

## 8. programming.chanmeng.org — 5-Cohort Bilingual AI Programming Teaching Platform with RAG Assistant

**Dates:** Nov 2024 – Present
**Associated with:** TechNest Community

```
The bilingual teaching site behind every AI programming cohort I've run since late 2024 — Forward with Her (2024-winter, 2025-summer), Her Waka 2026 (NZ Ministry of Social Development funded, at academyEX Auckland), Peyvand Academy 2026, and TechNest 2026 (Canada). All five cohorts coexist on one platform; each student gets their own version-aware course.

• In-course AI assistant: about 1,200 chunks of course material indexed with RAG (retrieval-augmented generation — the AI looks up the cohort's actual materials before answering, so students don't get hallucinations from the wrong version).
• 211 of 220 non-merge commits solo (~96%); the remainder are bot commits (Claude code-review automation + Dependabot).
• Notion-as-CMS classroom: course-wide message board, capstone-showcase page with live audience voting, Typst PDF handouts auto-built from MDX.
• Bilingual EN / CN with Algolia contextual search.

Stack: Docusaurus 3.8, Cloudflare Pages, Llama 3.1 8B via Cloudflare Workers AI + Vectorize, Notion API, Algolia, Typst.
```

**Skills:** Docusaurus, Retrieval-Augmented Generation (RAG), Cloudflare Pages / Workers, Cloudflare Workers AI, Notion API, Algolia, Typst

## 9. Tam-AI-Ti — Voice-First AI Financial-Wellness Coach (Te Whare Tapa Whā)

**Dates:** Sep 2025 – Apr 2026
**Other contributors:** yes

```
Tam-AI-Ti is a voice-first AI financial-wellness coach grounded in Te Whare Tapa Whā — the Māori model of holistic health where physical, mental, spiritual, and family wellbeing are inseparable from financial decisions. Users talk to the coach in te reo Māori or English; the coach reflects back in the same cultural frame, not as a Western budgeting app with a cultural wrapper.

A development commission from Riria (Missy) Te Kanawa, Māori Executive Lead — Strategy & Governance at ASB Bank (former KPMG NZ Māori Sector Partner), introduced by Dr Mahsa Mohaghegh.

• 351 solo commits over six months. 48-table / 494-column schema across 10 modules where every Hauora dimension is a typed column, not UI decoration: culture is in the schema.
• 19-user research cohort (Oct 2025 – Mar 2026): 181 bilingual journal entries, 35 voice sessions, 146 AI coach messages — sustained engagement on a pre-commercial product with zero marketing.
• Voice via OpenAI's Realtime API over WebRTC, with server-side VAD.

Stack: Next.js 15.5, React 19.1, Drizzle + Neon Postgres + pgVector (1536-dim), OpenAI (gpt-4o-mini / gpt-4o / gpt-realtime), CopilotKit.
```

**Skills:** Voice AI (OpenAI Realtime), pgVector, Next.js, React, Drizzle ORM, Neon Postgres, OpenAI API, CopilotKit

## 10. Sanicle.AI — Multi-Tenant FemTech SaaS with IBM watsonx

**Dates:** Feb 2025 – Feb 2026
**Associated with:** Sanicle
**Other contributors:** yes

```
Sanicle.AI is the multi-tenant FemTech platform that lets US employers offer menstrual and menopause workplace-wellness support without forcing employees to expose anything personal to HR. Employees get a private dashboard for cycle tracking, AI consultations, and leave requests; HR Managers see only de-identified, aggregate analytics so they can plan around real health patterns instead of guesses.

• Integrated IBM watsonx (running Llama 3.1 405B) inside the employee dashboard — the engineering work that anchored Sanicle's IBM Silver Partner certification and PartnerPlus directory listing.
• Dual-AI resilience: watsonx primary, Google Gemini fallback when watsonx exceeds Vercel's function-timeout ceiling — no user sees a stalled assistant.
• 377 commits across four repositories, every one mine, over 12 months. A NextAuth 5 auth-redirect production fix I published was acknowledged by Vercel Staff Amy Egan on the Vercel community forum.

Stack: Next.js 15, React 19, NextAuth 5, Drizzle + Neon Postgres, Upstash Redis, Vercel AI SDK, IBM watsonx + Google Gemini fallback.
```

**Skills:** Multi-Tenant Architecture, IBM watsonx, Next.js, NextAuth, Drizzle ORM, Neon Postgres, Upstash Redis, Vercel AI SDK, Google Gemini
**Media:** `Sanicle-AI: Women's Health Platform for Workplace Wellness` · `screencapture-sanicle-ai-vercel-app-chat-36a2b38e-be71-4c62-a459-ff43cb6d5c7c-2025-03-10-21_31_22.png` · `screencapture-sanicle-ai-vercel-app-employee-dashboard-f13eaf10-0a5b-49cf-b943-c35de5f631b4-events-2025-03-10-21_29_11.png`  _(Show all 10 media)_

## 11. Sanicle.Cloud — Corporate Site with IBM watsonx Conversational Assistant

**Dates:** Apr 2025 – Feb 2026
**Associated with:** Sanicle
**Other contributors:** yes

```
Sanicle.Cloud is the public-facing website that introduces Sanicle's workplace-wellness products to employers, HR brokers, and journalists covering FemTech. Visitors can click through the standard sections (platform, solutions, team, ROI calculator, demo request) or just ask an embedded IBM watsonx-powered assistant in natural language and skip the navigation entirely.

• Recommended and executed the migration off Sanicle's legacy Bubble no-code site — the case was that no-code couldn't support enterprise authentication, multi-tenant data, watsonx integration, or Vercel-native CI/CD. The team accepted; the migration shipped solo.
• Built on Next.js 15 with watsonx (Llama 3.1 405B) as the conversational layer. The watsonx integration carried Sanicle into IBM's Business Partner Network and the PartnerPlus directory listing.

Stack: Next.js 15, React 19, TypeScript, Tailwind, IBM watsonx, Vercel.
```

**Skills:** Next.js, IBM watsonx, React, TypeScript, Tailwind CSS, Conversational AI, Vercel
**Media:** `screencapture-sanicle-cloud-2025-04-18-16_24_26.png` · `screencapture-sanicle-cloud-team-chan-meng-2025-04-18-16_28_20.png` · `screencapture-sanicle-cloud-demo-2025-04-18-16_27_59.png`  _(Show all 13 media)_

## 12. Google News MCP Server — Early-Ecosystem AI Tool-Use Server

**Dates:** Dec 2024 – Dec 2024

```
A Model Context Protocol (MCP — Anthropic's open standard that lets AI agents safely use real tools and data) server that gives AI assistants live access to Google News with topical categorisation, region/language targeting, and full-coverage drill-down. Used by people whose AI assistant needs to know what happened today, not what was true at the training cutoff.

• Shipped Dec 30, 2024 — 35 days after Anthropic's Nov 25, 2024 MCP launch. One of the earliest community MCP servers in existence.
• Listed as no. 10 in DataCamp's "Top 10 MCP Servers & Clients for AI Workflow Automation in 2026", named in PulseMCP's Weekly Pulse newsletter the week it shipped, and the subject of a Skywork AI article, "The AI Engineer's Guide to Real-Time News Integration".
• Carries the PulseMCP "Top Pick" badge, with PulseMCP's own estimate of 38k visitors and a #1,060 popularity rank (read Oct 2026); Glama grades it A for license and for quality.
• Listed across 15+ MCP catalogs, including punkpeye/awesome-mcp-servers, Glama, mcp.so, MCP Market and Augment Code's registry.

Stack: TypeScript + Node.js + @modelcontextprotocol/sdk + SerpAPI; published as @chanmeng666/google-news-server on npm.
```

**Skills:** Model Context Protocol (MCP), TypeScript, Node.js, SerpAPI, npm Publishing
**Media:** `GitHub - ChanMeng666/server-google-news` · `2024-12-30 021446.png` · `2024-12-30 021524.png`  _(Show all 5 media)_

## 13. CORDE Mobile — Offline-First Field-Operations App (React Native)

**Dates:** Jun 2024 – Nov 2024
**Associated with:** CORDE
**Other contributors:** yes

```
A React Native field-operations app for CORDE — a 30+-year-old, 164-staff Canterbury civil-construction contractor whose crews work in rural areas where mobile coverage drops out. The tablet becomes the system of record at the moment of work: text + photos + GPS + timestamps captured locally, integrity-checked, and reconciled to CORDE's central Workbench platform on reconnection — including the awkward cases: duplicate IDs, partial sync, mid-batch drops.

• #1-most-prolific contributor on the codebase: 227 of 541 commits (42%), ahead of teammates Luke Shi (32.3%) and Xue Zheng (25.7%).
• Effectively sole author of the team documentation repository (140 of 143 commits, 97.9%), built against 14 Workbench API specifications authored by Kullum Ladley.
• Still in active use today by CORDE's field crews; kept current through React Native upgrades and Android 16 KB page-size compliance.

Stack: React Native 0.74 at handover (0.83 today), TypeScript, Native Base, SQLite, native geolocation / camera / image-picker / file-system / secure keychain.
```

**Skills:** React Native, Offline-First Architecture, TypeScript, Native Base, SQLite, Mobile Application Development
**Media:** `CORDE Mobile Application: Revolutionizing Field Operations` · `1-1-LoginScreen.png` · `1-2-3-LoginScreen.png`  _(Show all 9 media)_
