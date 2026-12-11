/* Auto-extracted from GRO10X Muse HTML storefronts (10XDev, 10XM, 10XD, 10XBIZ) */
/* Indicative BDT conversion: 1 USD = 120 BDT */
(function (global) {
  "use strict";
  global.WORKFORCE_USD_TO_BDT = 120;
  global.WORKFORCE_TEAMS = {
  "10xdev": {
    "id": "10xdev",
    "label": "10XDev · Engineering",
    "shortLabel": "10XDev",
    "functionCode": "Function 01",
    "leadName": "Arif",
    "leadTitle": "Dev Team Lead",
    "tagline": "Talk to the Dev Team Lead — build with clear scope, clear cost.",
    "bench": [
      "AI Sales Agents",
      "Voice Booking",
      "Governed AI Systems"
    ],
    "heroImage": "/images/workforce/leads/arif.jpg",
    "images": {
      "shopfront": "/images/workforce/10xdev/shopfront.webp",
      "welcome": "/images/workforce/10xdev/welcome.webp",
      "present": "/images/workforce/10xdev/present.webp",
      "budget": "/images/workforce/10xdev/budget.webp",
      "search": "/images/workforce/10xdev/search.webp",
      "suggestions": "/images/workforce/10xdev/suggestions.webp",
      "stage": "/images/workforce/10xdev/stage.webp",
      "compare": "/images/workforce/10xdev/compare.webp",
      "bag": "/images/workforce/10xdev/bag.webp",
      "booking": "/images/workforce/10xdev/booking.webp",
      "celebrate": "/images/workforce/10xdev/celebrate.webp"
    },
    "introLines": {
      "greeting": "Welcome! I'm Arif, Dev Team Lead at GRO10X. This is our engineering storefront — productised services with clear scope, honest running costs and a proper discovery process. Let's get introduced first.",
      "discovery": "Tell me about you and your business. Once I understand it, I can tell whether a sales agent, voice agent, RAG, automation — or a full system — will actually move the needle for you.",
      "services": "We have 12 productised outcomes on the counter. Every one has a clear scope boundary — by channel, workflow, document or screen count. Take a look.",
      "budget": "Tell me your budget in USD. Entry services start low, but with CRM, voice and governance the investment goes higher — I'll match packages to your range.",
      "booking": "Booking — choose your discovery call slot. On the call we confirm your fixed quote, running-cost estimate and Care Plan. Human handoff is part of the plan."
    },
    "pricingNote": "Indicative GRO10X pricing — final fixed quote confirmed in discovery.",
    "services": [
      {
        "id": "sales",
        "name": "AI Sales Agent Starter",
        "cat": "AI Agent",
        "desc": "A 24/7 sales and support agent for your website and WhatsApp — FAQ, lead capture, booking and orders, with human handoff.",
        "monthly": false,
        "priceUsd": 150,
        "priceMaxUsd": 950,
        "priceLabel": "$150 – $950",
        "priceBdtLabel": "৳18,000 – ৳114,000",
        "time": "Indicative delivery: 3–7 days by tier",
        "tech": "Voiceflow / ManyChat / n8n · GPT-4 · RAG · CRM · WhatsApp Cloud API",
        "includes": [
          "Website chat + WhatsApp agent (by tier)",
          "Answers trained on your FAQs and business data",
          "Lead capture to Google Sheets / CRM",
          "Human handoff with full transcript"
        ],
        "ladder": [
          [
            "Basic — $150",
            "FAQ bot · 1 channel"
          ],
          [
            "Standard — $450",
            "RAG + CRM + auth + multi-language"
          ],
          [
            "Premium — $950",
            "Up to 4 platforms + automation"
          ]
        ],
        "bounds": "Scope: Basic = 1 channel, FAQ only. Standard = RAG + 1 CRM. Premium = up to 4 platforms. Extra channels or workflows are scoped separately.",
        "excludes": "Excludes: ad spend, CRM subscription, custom backend, content writing. You will need: a WhatsApp Business number and your FAQs / business documents.",
        "runningCost": "Running costs are separate: AI model usage, WhatsApp conversation charges, and hosting / platform fees. You pay usage on your own API keys — we estimate it during discovery.",
        "bundle": "Pairs well with: WhatsApp Lead Engine + Voice Booking + Care Plan",
        "kw": [
          "ai",
          "agent",
          "chatbot",
          "bot",
          "sales",
          "support",
          "website"
        ]
      },
      {
        "id": "whatsapp",
        "name": "WhatsApp Lead Engine",
        "cat": "AI Agent",
        "desc": "WhatsApp chat that understands voice notes, replies instantly, saves leads, and handles booking and follow-up.",
        "monthly": false,
        "priceUsd": 80,
        "priceMaxUsd": 300,
        "priceLabel": "$80 – $300",
        "priceBdtLabel": "৳9,600 – ৳36,000",
        "time": "Indicative delivery by scope",
        "tech": "WhatsApp Business Cloud API · ChatGPT API · Telegram option · Python / n8n",
        "includes": [
          "WhatsApp AI chat + voice-note handling",
          "Replies trained on your business data, with memory on higher tiers",
          "Lead capture + booking / order flow",
          "CRM / Sheets follow-up hook"
        ],
        "ladder": [
          [
            "Entry — $80–$90",
            "ChatGPT + WhatsApp integration"
          ],
          [
            "Growth — $150",
            "Memory + business data"
          ],
          [
            "Scale — $250–$300",
            "Additional APIs + text & voice + automation"
          ]
        ],
        "bounds": "Scope: 1 WhatsApp number, 1 lead destination (Sheet / CRM). Extra numbers, catalogues or payment flows are scoped separately.",
        "excludes": "Excludes: Meta approval cannot be guaranteed. You will need: a verified WhatsApp Business account.",
        "runningCost": "Running costs are separate: WhatsApp per-conversation charges, model usage, and n8n / hosting where needed.",
        "bundle": "Pairs well with: AI Sales Agent Starter + Automation Sprint",
        "kw": [
          "whatsapp",
          "lead",
          "chatbot",
          "bot",
          "ai",
          "agent",
          "ecommerce",
          "shop"
        ]
      },
      {
        "id": "voice",
        "name": "Voice Booking Agent",
        "cat": "AI Agent",
        "desc": "An AI receptionist that answers calls, speaks naturally, and books appointments — ideal for clinics, salons, real estate and service businesses.",
        "monthly": false,
        "priceUsd": 150,
        "priceMaxUsd": 750,
        "priceLabel": "$150 – $750",
        "priceBdtLabel": "৳18,000 – ৳90,000",
        "time": "Basic ~3 days · Standard ~5 days · Premium ~7 days",
        "tech": "Vapi / Retell · ElevenLabs / Twilio option · Calendar / CRM",
        "includes": [
          "AI voice receptionist — call answering + booking",
          "Calendar connection + reminder hook",
          "Lead saved to CRM + SMS / email follow-up by tier",
          "Hot-lead transfer to a human"
        ],
        "ladder": [
          [
            "Basic — $150",
            "Voice agent + booking"
          ],
          [
            "Standard — $450–$650",
            "Calendar + CRM + reminders"
          ],
          [
            "Premium — $750+",
            "Speed-to-lead / multi-flow setups"
          ]
        ],
        "bounds": "Scope: 1 voice, 1 calendar, 1 booking flow. Call volume affects usage. Extra languages or flows are new scope.",
        "excludes": "Excludes: phone number, telephony minutes, platform subscriptions. You will need: calendar, service list and opening hours.",
        "runningCost": "Running costs matter here: typical small-business voice usage is around $20–$100/month, plus telephony per-minute and model costs.",
        "bundle": "Pairs well with: WhatsApp Lead Engine for follow-up when a call is missed",
        "kw": [
          "voice",
          "call",
          "booking",
          "appointment",
          "phone",
          "ai",
          "agent",
          "clinic",
          "real estate"
        ]
      },
      {
        "id": "rag",
        "name": "RAG Knowledge Agent",
        "cat": "AI Agent",
        "desc": "An agent that learns from your PDFs, documents and website and answers with source citations — less hallucination, more trust.",
        "monthly": false,
        "priceUsd": 90,
        "priceMaxUsd": 550,
        "priceLabel": "$90 – $550",
        "priceBdtLabel": "৳10,800 – ৳66,000",
        "time": "Indicative delivery: around 5 days for Standard",
        "tech": "LangChain / LangGraph · OpenAI / Claude · Qdrant / Pinecone / ChromaDB · FastAPI",
        "includes": [
          "RAG answers from your documents, with source citations",
          "Website widget / API delivery by tier",
          "Custom UI on Standard and above",
          "Accuracy testing with evaluation questions"
        ],
        "ladder": [
          [
            "Basic — $90–$120",
            "Up to 30 documents / pages"
          ],
          [
            "Standard — $250–$450",
            "Up to 100 docs / pages + website crawl"
          ],
          [
            "Premium — $450–$550",
            "WhatsApp / Slack / REST API channels"
          ]
        ],
        "bounds": "Scope: document limits by tier — Basic 30, Standard 100. More documents require a re-indexing scope. Poor-quality or scanned documents reduce accuracy.",
        "excludes": "Excludes: document cleaning, OCR, content rewriting. You will need: access to the correct, current source documents.",
        "runningCost": "Running costs are separate: model usage, vector database and hosting. Costs grow with usage — monthly reporting is included in the Care Plan.",
        "bundle": "Pairs well with: Sales Agent knowledge base + Care Plan monitoring",
        "kw": [
          "rag",
          "knowledge",
          "document",
          "pdf",
          "chatbot",
          "ai",
          "agent",
          "data"
        ]
      },
      {
        "id": "auto",
        "name": "Automation Sprint",
        "cat": "Automation",
        "desc": "Lead follow-up, booking, and Sheet / CRM updates automated with n8n workflows — so repetitive work runs itself.",
        "monthly": false,
        "priceUsd": 90,
        "priceMaxUsd": 375,
        "priceLabel": "$90 – $375",
        "priceBdtLabel": "৳10,800 – ৳45,000",
        "time": "Starts from 1 workflow",
        "tech": "n8n · AI APIs · Webhooks · CRM · Database",
        "includes": [
          "Tested workflow + tuned AI prompt",
          "Workflow file (JSON) + setup instructions",
          "Lead routing / follow-up sequence by tier",
          "Human approval point where needed"
        ],
        "ladder": [
          [
            "Starter — $90–$100",
            "1 workflow · up to 3 apps"
          ],
          [
            "Pro — $250",
            "3 workflows + memory + 2 platforms"
          ],
          [
            "Business — $350–$375",
            "5 workflows + full automation + 3 platforms"
          ]
        ],
        "bounds": "Scope: workflow and platform counts are fixed by tier. A new app or new workflow is a new sprint.",
        "excludes": "Excludes: third-party app subscriptions, data migration. You will need: login / API access for all connected apps.",
        "runningCost": "Running costs are separate: n8n / hosting, connected app plans, and AI usage.",
        "bundle": "Pairs well with: WhatsApp Lead Engine + Integration / API",
        "kw": [
          "automation",
          "auto",
          "workflow",
          "n8n",
          "lead",
          "follow"
        ]
      },
      {
        "id": "motion",
        "name": "Motion Website",
        "cat": "Motion Website",
        "desc": "A brand website with 3D feel, scroll animation and lead capture — designed not just to look good, but to convert.",
        "monthly": false,
        "priceUsd": 80,
        "priceMaxUsd": 500,
        "priceLabel": "$80 – $500",
        "priceBdtLabel": "৳9,600 – ৳60,000",
        "time": "Indicative delivery: landing page from 4 days",
        "tech": "Webflow / WordPress · Three.js / WebGL · GSAP · Spline · Lottie",
        "includes": [
          "Responsive animated landing page / website",
          "Scroll animation + interactive sections",
          "Lead form / booking hook",
          "Mobile performance check"
        ],
        "ladder": [
          [
            "Basic — $80–$100",
            "1-page animated landing + hosting setup"
          ],
          [
            "Standard — $250",
            "3-page website"
          ],
          [
            "Premium — $350–$500",
            "5-page / 3D interactive website"
          ]
        ],
        "bounds": "Scope: page count is fixed by tier — 1 / 3 / 5 pages. Copy, photos and video are supplied by you or scoped separately.",
        "excludes": "Excludes: domain, hosting renewal, premium theme / plugin licences, copywriting.",
        "runningCost": "Running costs are separate: hosting + domain (yearly), plus AI usage if an agent is included.",
        "bundle": "Pairs well with: AI Sales Agent Starter — so the website can sell while you sleep",
        "kw": [
          "website",
          "site",
          "landing",
          "brand",
          "motion",
          "web"
        ]
      },
      {
        "id": "webapp",
        "name": "Web App / SaaS MVP",
        "cat": "Web App",
        "desc": "A SaaS MVP with login, dashboard and payments — starting with paid discovery, then built to a fixed scope.",
        "monthly": false,
        "priceUsd": 90,
        "priceMaxUsd": 990,
        "priceLabel": "$90 – $990",
        "priceBdtLabel": "৳10,800 – ৳118,800",
        "time": "Phased delivery after discovery",
        "tech": "Next.js · React · TypeScript · Node · PostgreSQL · Stripe · OpenAI · n8n",
        "includes": [
          "Paid discovery: written scope + fixed quote ($90, credited toward build)",
          "Login + database + dashboard",
          "1 AI workflow on Standard",
          "Stripe + admin roles on Premium"
        ],
        "ladder": [
          [
            "Discovery — $90",
            "Scope + fixed quote · credited toward build"
          ],
          [
            "Standard — up to $590",
            "Login, DB, dashboard, 1 workflow, up to 5 screens"
          ],
          [
            "Premium — $990",
            "Stripe, admin roles, 2 integrations, up to 10 screens"
          ]
        ],
        "bounds": "Scope: screen and integration counts — Standard 5 screens / 1 workflow, Premium 10 screens / 2 integrations. Anything beyond is Phase 2.",
        "excludes": "Excludes: hosting, domain, API credits, third-party fees. Features are frozen during discovery.",
        "runningCost": "Running costs are separate: hosting, database, Stripe fees and AI usage.",
        "bundle": "Pairs well with: Dashboard + Governed AI + Care Plan",
        "kw": [
          "web app",
          "saas",
          "platform",
          "portal",
          "mvp",
          "app",
          "dashboard"
        ]
      },
      {
        "id": "mobile",
        "name": "Mobile App",
        "cat": "Mobile App",
        "desc": "One codebase for Android and iOS — cross-platform app with AI chat, payments and push notifications.",
        "monthly": false,
        "priceUsd": 100,
        "priceMaxUsd": 700,
        "priceLabel": "$100 – $700",
        "priceBdtLabel": "৳12,000 – ৳84,000",
        "time": "Indicative delivery by scope",
        "tech": "Flutter · React Native · OpenAI API · Backend APIs",
        "includes": [
          "Android + iOS from a single codebase",
          "AI chatbot / OpenAI integration option",
          "Payment integration experience, by scope",
          "Admin / push / analytics available as add-ons"
        ],
        "ladder": [
          [
            "Starter — $100–$150",
            "Cross-platform app shell + AI chat"
          ],
          [
            "Growth — $480",
            "App + website / chatbot bundle"
          ],
          [
            "Pro — $700",
            "Flutter app + AI + payments"
          ]
        ],
        "bounds": "Scope: screen and feature list frozen in discovery. Store submission scope is confirmed before order.",
        "excludes": "Excludes: Apple / Google developer account fees, backend hosting, store rejection fixes beyond agreed rounds.",
        "runningCost": "Running costs are separate: backend hosting, AI usage, and push / map third-party services.",
        "bundle": "Pairs well with: Web App backend + AI Sales Agent",
        "kw": [
          "app",
          "mobile",
          "android",
          "ios",
          "flutter"
        ]
      },
      {
        "id": "ecom",
        "name": "E-commerce Agent",
        "cat": "E-commerce",
        "desc": "AI support and sales agent for Shopify and WhatsApp stores — order tracking, recommendations and human handoff.",
        "monthly": false,
        "priceUsd": 35,
        "priceMaxUsd": 750,
        "priceLabel": "$35 – $750",
        "priceBdtLabel": "৳4,200 – ৳90,000",
        "time": "Indicative delivery by scope",
        "tech": "Shopify · OpenAI API · WhatsApp AI · CRM automation",
        "includes": [
          "Shopify support chatbot on your own OpenAI key",
          "Product recommendations / order help",
          "WhatsApp catalogue + order capture on higher tiers",
          "Human handoff for sensitive cases"
        ],
        "ladder": [
          [
            "Entry — $35",
            "Shopify chatbot"
          ],
          [
            "Growth — $160–$600",
            "Chat + voice support bundle"
          ],
          [
            "Scale — $750",
            "WhatsApp commerce + CRM follow-up"
          ]
        ],
        "bounds": "Scope: 1 store, 1 channel on entry tier. Larger catalogues and order flows expand scope.",
        "excludes": "Excludes: Shopify plan, theme licence, product uploads beyond agreed count. You will need: store access and product data.",
        "runningCost": "Running costs are separate: you pay model usage directly — no platform fee does not mean no cost. WhatsApp charges are also separate.",
        "bundle": "Pairs well with: WhatsApp Lead Engine + Automation Sprint (order → sheet → follow-up)",
        "kw": [
          "ecommerce",
          "e-commerce",
          "shop",
          "store",
          "sell",
          "shopify"
        ]
      },
      {
        "id": "dash",
        "name": "Dashboard",
        "cat": "Dashboard",
        "desc": "Sales, stock and team in one place — admin dashboard with login, charts and payment views on a single screen.",
        "monthly": false,
        "priceUsd": 120,
        "priceMaxUsd": 590,
        "priceLabel": "$120 – $590",
        "priceBdtLabel": "৳14,400 – ৳70,800",
        "time": "Indicative delivery by scope",
        "tech": "React · Node · Express · MongoDB / PostgreSQL · Stripe",
        "includes": [
          "Login + admin dashboard",
          "Charts + operational views",
          "Stripe payment view",
          "Roles, confirmed by scope"
        ],
        "ladder": [
          [
            "Core — $120",
            "Login + dashboard + charts"
          ],
          [
            "Business — $590",
            "Dashboard + Stripe + admin features"
          ]
        ],
        "bounds": "Scope: screen and role counts confirmed in discovery. Unlimited custom reports require a custom scope.",
        "excludes": "Excludes: data migration, third-party data source fees. You will need: access to your data source (Sheet / DB / CRM).",
        "runningCost": "Running costs are separate: hosting and database.",
        "bundle": "Pairs well with: SaaS MVP admin layer + AI summary add-on",
        "kw": [
          "dashboard",
          "report",
          "analytics",
          "data",
          "admin"
        ]
      },
      {
        "id": "api",
        "name": "Integration / API",
        "cat": "Integration/API",
        "desc": "Connect your CRM, sheets, payments and couriers to your agent — the bridge from demo to real operations.",
        "monthly": false,
        "priceUsd": 90,
        "priceMaxUsd": 250,
        "priceLabel": "$90 – $250",
        "priceBdtLabel": "৳10,800 – ৳30,000",
        "time": "Indicative delivery by scope",
        "tech": "n8n · APIs · Webhooks",
        "includes": [
          "n8n workflow + API integration",
          "AI step / CRM routing option",
          "Tested handover + setup notes",
          "Monitoring available as add-on"
        ],
        "ladder": [
          [
            "Starter — $90",
            "1 integration workflow"
          ],
          [
            "Growth — $250",
            "API + AI step + CRM hook"
          ]
        ],
        "bounds": "Scope: agreed API count only. Missing API access or rate limits will affect timeline.",
        "excludes": "Excludes: third-party plan upgrades, custom API development where a vendor API does not exist.",
        "runningCost": "Running costs are separate: n8n / hosting and vendor API usage.",
        "bundle": "Pairs well with: Automation Sprint + Governed AI System",
        "kw": [
          "api",
          "integration",
          "connect",
          "bkash",
          "crm",
          "webhook"
        ]
      },
      {
        "id": "governed",
        "name": "Governed AI System",
        "cat": "Integration/API",
        "desc": "A reliable AI system with human approval, audit logs and verification tests — for workflows where mistakes cost money.",
        "monthly": false,
        "priceUsd": 250,
        "priceMaxUsd": 2500,
        "priceLabel": "$250 – $2,500",
        "priceBdtLabel": "৳30,000 – ৳300,000",
        "time": "Phased delivery strongly recommended",
        "tech": "Python · TypeScript · APIs · n8n · ElevenLabs · OpenAI / Claude / Gemini · RAG · CRM",
        "includes": [
          "Multi-workflow AI system design",
          "Human approval checkpoints",
          "Audit logs + verification / acceptance tests",
          "Phased rollout — from demo to production"
        ],
        "ladder": [
          [
            "Starter — $250",
            "2-tool workflow"
          ],
          [
            "Business — mid range",
            "Up to 5 actions + conditions + AI"
          ],
          [
            "Governed — $2,500",
            "Up to 10 actions + approval + audit logs + tests"
          ]
        ],
        "bounds": "Scope: action counts — 2 / 5 / 10. Additional actions are a new phase. Security and data-access review are mandatory.",
        "excludes": "Excludes: hosting, API usage, third-party plans. You will need: a process owner and an approval owner.",
        "runningCost": "Running costs are separate: hosting, API / model, voice if included, and monitoring. Running a governed system without a Care Plan is risky.",
        "bundle": "Pairs well with: Care Plan (monitoring + monthly optimisation) — strongly recommended for this product",
        "kw": [
          "governed",
          "enterprise",
          "system",
          "automation",
          "api",
          "ai",
          "agent",
          "voice"
        ]
      }
    ],
    "addons": [
      {
        "id": "discovery",
        "name": "Paid Discovery — Credited Toward Build",
        "monthly": false,
        "priceUsd": 90,
        "priceMaxUsd": 90,
        "priceLabel": "$90 · credited",
        "priceBdtLabel": "৳10,800",
        "desc": "Written scope + fixed quote. If you proceed to build, the $90 is credited toward your build price."
      },
      {
        "id": "care",
        "name": "Care Plan — Monitoring & Optimisation",
        "monthly": false,
        "priceUsd": 0,
        "priceMaxUsd": 0,
        "priceLabel": "Monthly · scoped in discovery",
        "priceBdtLabel": "Free",
        "desc": "Conversation monitoring, prompt / workflow optimisation, new integration support, monthly performance report and support SLA. The build is the start — the Care Plan is the ongoing value."
      }
    ],
    "faqs": [
      {
        "q": "How do pricing and Paid Discovery work?",
        "a": "Paid Discovery is $90 (~৳10,800) for a written scope, fixed quote, and running-cost estimate. If you proceed to build, the $90 is credited toward your build."
      },
      {
        "q": "Are monthly running costs included in the build price?",
        "a": "No — AI model/API usage, WhatsApp conversation fees, voice minutes ($20–$100/mo typical), and hosting are separate so nothing is hidden. You pay usage on your own API keys."
      },
      {
        "q": "What happens when the AI agent gets stuck?",
        "a": "Every agent includes human handoff with the full transcript. If the agent does not know something, it escalates rather than guessing."
      },
      {
        "q": "What is the 4-step delivery process?",
        "a": "1. Paid Discovery ($90 credited) → 2. Fixed Quote approval → 3. Build & Verification Tests → 4. Launch & ongoing Care Plan."
      }
    ]
  },
  "10xm": {
    "id": "10xm",
    "label": "10XM · Media",
    "shortLabel": "10XM",
    "functionCode": "Function 02",
    "leadName": "Samia",
    "leadTitle": "Media Team Lead",
    "tagline": "Films, pitches & content systems that people stop, watch and remember.",
    "bench": [
      "CFC Sponsor Film",
      "PassKoro Explainer",
      "NHF Pitch Pack"
    ],
    "heroImage": "/images/workforce/leads/samia.jpg",
    "images": {
      "hero": "/images/workforce/10xm/hero.webp",
      "present": "/images/workforce/10xm/present.webp",
      "search": "/images/workforce/10xm/search.webp",
      "checkout": "/images/workforce/10xm/checkout.webp",
      "booking": "/images/workforce/10xm/booking.webp",
      "celebrate": "/images/workforce/10xm/celebrate.webp"
    },
    "introLines": {
      "greeting": "Welcome in. I am your Media Lead at GRO10X. In 10XM we make films, pitches and content systems that make people stop, watch and remember. Tell me what you are trying to move — investors, sponsors, customers or an audience.",
      "discovery": "Lovely to meet you. Tell me a little about your project first, and I will already be thinking about whether you need a pitch, a film, or a whole content system.",
      "services": "This is the counter. Ten productised media services, each with a clear ladder and hard scope boundaries — duration, concepts, revisions and formats in plain English. Pick the closest need.",
      "budget": "Now budget and timeline, honestly. A single ad and a flagship brand film are different productions. Your range helps me recommend the right tier, not the most expensive one.",
      "booking": "Booking — choose your discovery call. Payment here is a front-end booking flow in this experience; we confirm method and schedule on the call. No real payment is taken on this page."
    },
    "pricingNote": "Indicative GRO10X pricing — final fixed quote is confirmed after your free AI Diagnostic Audit and paid discovery. Third-party costs are always shown separately.",
    "services": [
      {
        "id": "pitch",
        "name": "Pitch System",
        "cat": "Pitch Systems",
        "desc": "Investor, sponsor and sales pitch that tells one clear story — narrative, design, financial visuals and a leave-behind pack.",
        "monthly": false,
        "priceUsd": 150,
        "priceMaxUsd": 950,
        "priceLabel": "$150 – $950",
        "priceBdtLabel": "৳18,000 – ৳114,000",
        "time": "Review 2–3 days · Full system 5–10 days",
        "tech": "",
        "includes": [
          "Narrative structure: problem, solution, market, traction, team, ask",
          "Designed deck in PowerPoint / Google Slides + PDF",
          "Charts, infographics and financial visuals in your brand",
          "Speaker notes + 1-page executive summary (higher tiers)"
        ],
        "ladder": [
          [
            "Review — $150",
            "Slide-by-slide critique + priority fixes · up to 15 slides"
          ],
          [
            "Build — $450",
            "Up to 15 slides · story + design · 3 revisions"
          ],
          [
            "Investor System — $950",
            "Up to 25 slides + data room visuals + pitch film teaser + 5 revisions"
          ]
        ],
        "bounds": "Hard bounds: slide count by tier (15 / 15 / 25). Concepts: 1 narrative direction, 2 design routes on Build+. Revisions as ladder. Formats: PPTX + PDF included; Keynote / Figma on request.",
        "excludes": "Excludes: financial modelling from scratch, legal review, photography shoot. Prerequisites: your numbers, traction proof, logo and brand assets, single decision-maker for feedback.",
        "runningCost": "Third-party: stock imagery licences if premium stock is chosen, printing if you need hard copies. No monthly cost unless you add Care.",
        "bundle": "Bundle: pair with Explainer Film for a live pitch + video leave-behind, or Sponsor Film for sponsor meetings.",
        "kw": [
          "pitch",
          "investor",
          "fundrais",
          "sponsor",
          "deck",
          "proposal",
          "startup",
          "raise"
        ]
      },
      {
        "id": "explainer",
        "name": "Explainer Film",
        "cat": "Explainer Films",
        "desc": "A 60–90 second film that makes a complex product obvious — script, storyboard, animation, voice and sound, end to end.",
        "monthly": false,
        "priceUsd": 250,
        "priceMaxUsd": 850,
        "priceLabel": "$250 – $850",
        "priceBdtLabel": "৳30,000 – ৳102,000",
        "time": "7–14 days by tier",
        "tech": "",
        "includes": [
          "Scriptwriting from your brief (up to 150 words per 60 sec)",
          "Storyboard + style frames before animation starts",
          "Custom 2D animation in your brand, not a generic template",
          "Professional voiceover, music licence and captions"
        ],
        "ladder": [
          [
            "Essential — $250",
            "30 sec · template-assisted motion · 2 revisions · 1080p"
          ],
          [
            "Signature — $550",
            "60 sec · custom illustration + voiceover · 3 revisions · Best value"
          ],
          [
            "Complete — $850",
            "90 sec · custom characters + sound design · 5 revisions + social cut-downs"
          ]
        ],
        "bounds": "Hard bounds: duration by tier (30 / 60 / 90 sec). 1 concept per film. Script changes after storyboard approval are a new scope. Formats: 16:9 master + 9:16 + 1:1 on Complete.",
        "excludes": "Excludes: live shoot, celebrity voice, full 3D character rigging. Prerequisites: product access / demo account, logo files, one approved script owner.",
        "runningCost": "Third-party: premium voice talent or stock footage beyond included library, extra language versions ($120–$250 each). Hosting is yours (YouTube / Vimeo / site).",
        "bundle": "Bundle: Product Demo Film for detail + Motion Graphics Package so every future video matches.",
        "kw": [
          "explainer",
          "explain",
          "product",
          "saas",
          "how it works",
          "animation",
          "app"
        ]
      },
      {
        "id": "sponsor",
        "name": "Sponsor Film",
        "cat": "Sponsor & Brand Films",
        "desc": "A sponsor-ready film that shows audience, emotion and brand value in under two minutes — built for boardrooms and inboxes.",
        "monthly": false,
        "priceUsd": 450,
        "priceMaxUsd": 1800,
        "priceLabel": "$450 – $1,800",
        "priceBdtLabel": "৳54,000 – ৳216,000",
        "time": "10–21 days",
        "tech": "",
        "includes": [
          "Sponsor narrative: audience, reach, emotion, brand fit",
          "Edit from your footage + licensed stock + motion graphics",
          "Sponsor logo lockups, lower thirds and end card system",
          "Versions for meeting (16:9), email and social (9:16)"
        ],
        "ladder": [
          [
            "Cut — $450",
            "Up to 60 sec · your footage + stock · 2 revisions"
          ],
          [
            "Story — $950",
            "Up to 120 sec · script + voiceover + graphics · 3 revisions"
          ],
          [
            "Premiere — $1,800",
            "Up to 180 sec · directed AI + stock blend · sound design · 5 revisions + sponsor deck pages"
          ]
        ],
        "bounds": "Hard bounds: duration by tier. 1 hero concept. Footage must be rights-cleared by you. Revisions cover edit, text and music — not a reshoot or new story.",
        "excludes": "Excludes: event filming, talent fees, venue, drone shoot. Prerequisites: event / brand footage, sponsor targets, brand guidelines, approval contact.",
        "runningCost": "Third-party: premium stock clips, music buyout for broadcast, paid distribution. Broadcast / cinema delivery specs quoted separately if needed.",
        "bundle": "Bundle: Pitch System (sponsor deck) + Social Content System to keep sponsors warm all season. Bench reference: CFC Sponsor Film.",
        "kw": [
          "sponsor",
          "sponsorship",
          "brand film",
          "event",
          "partner",
          "cfc"
        ]
      },
      {
        "id": "brandfilm",
        "name": "Brand Film",
        "cat": "Sponsor & Brand Films",
        "desc": "The film people remember you by — cinematic story, consistent characters and a world built around your brand.",
        "monthly": false,
        "priceUsd": 350,
        "priceMaxUsd": 2500,
        "priceLabel": "$350 – $2,500",
        "priceBdtLabel": "৳42,000 – ৳300,000",
        "time": "7–28 days by scope",
        "tech": "",
        "includes": [
          "Concept, treatment and script / storyboard",
          "Cinematic AI + stock / footage blend, colour grade and sound design",
          "Consistent hero character / product world across scenes",
          "Master film + trailer cut + social teasers (higher tiers)"
        ],
        "ladder": [
          [
            "Promo — $350",
            "30–45 sec · 1 world · 2 revisions · 1080p"
          ],
          [
            "Brand Film — $950",
            "60–90 sec · full story + voice + grade · 3 revisions · 4K"
          ],
          [
            "Cinematic System — $2,500",
            "Up to 180 sec · multi-scene world · director-led polish · 5 revisions + cut-down pack"
          ]
        ],
        "bounds": "Hard bounds: duration and scene count by tier. AI assets are generated for your brand only. 1 hero concept; a second concept is a new brief.",
        "excludes": "Excludes: full live-action shoot day, actors, locations, props. Prerequisites: brand strategy / guidelines, claims we can legally make, product in hand if product-led.",
        "runningCost": "Third-party: stock / music licences for paid media, voice talent buyout by territory and term, paid media spend itself.",
        "bundle": "Bundle: AI Video Ads cut from the same world — one shoot logic, many assets.",
        "kw": [
          "brand",
          "film",
          "cinematic",
          "commercial",
          "story",
          "launch"
        ]
      },
      {
        "id": "aiad",
        "name": "AI Video Ad",
        "cat": "Content Systems",
        "desc": "Scroll-stopping vertical ads for TikTok, Reels and Shorts — multiple hooks tested fast, made to sell one clear offer.",
        "monthly": false,
        "priceUsd": 95,
        "priceMaxUsd": 450,
        "priceLabel": "$95 – $450",
        "priceBdtLabel": "৳11,400 – ৳54,000",
        "time": "2–5 days",
        "tech": "",
        "includes": [
          "Hook-first scripts (3 hook angles on higher tiers)",
          "Vertical AI video with captions, voice and call to action",
          "Product presentation + offer framing",
          "Delivery in 9:16 for TikTok / Reels / Shorts + captions file"
        ],
        "ladder": [
          [
            "Single — $95",
            "1 ad · up to 15 sec · 1 revision"
          ],
          [
            "Growth — $220",
            "1 ad · up to 30 sec · script + B-roll polish · 2 revisions"
          ],
          [
            "Campaign — $450",
            "3 ads · up to 30 sec each · 3 hooks · 3 revisions"
          ]
        ],
        "bounds": "Hard bounds: ad count and duration by tier. AI presenter is AI-generated, not a real filmed creator — we label it clearly. Usage: organic + paid social for 12 months included in Campaign.",
        "excludes": "Excludes: ad spend, product samples shipping, real creator fees. Prerequisites: product photos / link, offer, claims and compliance limits, landing page.",
        "runningCost": "Third-party: platform ad spend is yours. Extra usage term, extra language or new hook batch quoted as a top-up.",
        "bundle": "Bundle: UGC / Content Engine for volume + Social Content System for monthly testing rhythm.",
        "kw": [
          "ad",
          "ads",
          "tiktok",
          "reels",
          "video ad",
          "campaign",
          "social",
          "promo"
        ]
      },
      {
        "id": "ugc",
        "name": "UGC / Content Engine",
        "cat": "Content Systems",
        "desc": "A repeatable engine of authentic-feeling short videos — hooks, scripts and edits you can publish every week without a shoot day.",
        "monthly": false,
        "priceUsd": 180,
        "priceMaxUsd": 750,
        "priceLabel": "$180 – $750",
        "priceBdtLabel": "৳21,600 – ৳90,000",
        "time": "First batch 4–7 days",
        "tech": "",
        "includes": [
          "Hook library and script system for your product",
          "AI-assisted UGC-style videos with human-directed edit and polish",
          "Captions, B-roll and graphic elements by tier",
          "Content calendar for the batch so posting is planned, not random"
        ],
        "ladder": [
          [
            "Starter Batch — $180",
            "3 videos · up to 30 sec each · captions · 1 revision each"
          ],
          [
            "Growth Batch — $420",
            "6 videos · scripts + B-roll + graphics · 2 revisions each"
          ],
          [
            "Scale Batch — $750",
            "10 videos · 3 hook variations on hero product · priority turnaround"
          ]
        ],
        "bounds": "Hard bounds: video count by tier. All content is AI-generated with human oversight — disclosed as such. Revisions do not include changing the product offer mid-batch.",
        "excludes": "Excludes: filming real customers, influencer posting fees, product seeding. Prerequisites: product, reviews / proof we may quote, brand voice examples.",
        "runningCost": "Third-party: if you later add real creators, their fees and usage rights are separate. No platform fee from GRO10X for the files themselves.",
        "bundle": "Bundle: Social Content System (monthly engine) — batches become a rhythm, not a one-off.",
        "kw": [
          "ugc",
          "content",
          "creator",
          "tiktok",
          "reels",
          "short",
          "social"
        ]
      },
      {
        "id": "motion",
        "name": "Motion Graphics Package",
        "cat": "Motion & Design",
        "desc": "The reusable kit that makes every video look like you — logo animation, titles, lower thirds, transitions and end cards.",
        "monthly": false,
        "priceUsd": 120,
        "priceMaxUsd": 590,
        "priceLabel": "$120 – $590",
        "priceBdtLabel": "৳14,400 – ৳70,800",
        "time": "3–7 days",
        "tech": "",
        "includes": [
          "Animated logo reveal (multiple resolutions)",
          "Title cards, lower thirds and end cards in your brand",
          "Transitions and animated social templates",
          "Source files on higher tiers so your team can reuse them"
        ],
        "ladder": [
          [
            "Logo — $120",
            "Logo animation · HD + social versions · 2 revisions"
          ],
          [
            "Kit — $320",
            "Logo + titles + lower thirds + end card · Full HD · 3 revisions"
          ],
          [
            "System — $590",
            "Full kit in 4K + After Effects source + GIF loops + sound version"
          ]
        ],
        "bounds": "Hard bounds: asset count by tier. Logo must be supplied as vector (SVG / AI / EPS); redrawing a raster logo is an extra. Sound design included only on System.",
        "excludes": "Excludes: full rebrand, new logo design, character animation walk cycles. Prerequisites: vector logo, brand colours and fonts.",
        "runningCost": "Third-party: premium fonts if you choose licensed type. No monthly cost — it is a one-time kit, refreshed under Care if you want.",
        "bundle": "Bundle: add to any film — Explainer + Motion Kit is our most reordered pair.",
        "kw": [
          "motion",
          "logo",
          "animation",
          "graphics",
          "intro",
          "title",
          "brand"
        ]
      },
      {
        "id": "demo",
        "name": "Product Demo Film",
        "cat": "Explainer Films",
        "desc": "Your actual product, shown beautifully — a clean walkthrough of the workflow that turns interest into sign-ups.",
        "monthly": false,
        "priceUsd": 190,
        "priceMaxUsd": 690,
        "priceLabel": "$190 – $690",
        "priceBdtLabel": "৳22,800 – ৳82,800",
        "time": "3–10 days",
        "tech": "",
        "includes": [
          "UI capture / redrawn interface animation of your real product",
          "One complete workflow from first click to result (Standard+)",
          "On-screen text, callouts and chapter markers",
          "Horizontal master + vertical version on Premium"
        ],
        "ladder": [
          [
            "Teaser — $190",
            "1 feature · 30 sec · 2 revisions"
          ],
          [
            "Demo — $420",
            "1 full workflow · 60 sec · voiceover option · 5 revisions"
          ],
          [
            "Launch — $690",
            "Up to 2 features · 90 sec · 16:9 + 9:16 · source archive"
          ]
        ],
        "bounds": "Hard bounds: feature count by tier (1 / 1 workflow / 2). A revision is text, timing and transitions on approved screens — new screens or a changed flow are quoted separately. Script and voice are extras unless in tier.",
        "excludes": "Excludes: product redesign, filming hardware. Prerequisites: working product / staging access, approved feature list, dummy data that is safe to show.",
        "runningCost": "Third-party: none required for delivery. Budget for one update when your UI changes — Care covers small refreshes.",
        "bundle": "Bundle: Explainer Film tells the why, Demo Film proves the how — together they close the loop. Bench reference: PassKoro Explainer.",
        "kw": [
          "demo",
          "saas",
          "product",
          "walkthrough",
          "app",
          "software",
          "ui"
        ]
      },
      {
        "id": "social",
        "name": "Social Content System",
        "cat": "Content Systems",
        "desc": "A monthly system, not random posts — strategy, calendar, short video, graphics and reporting wired into one rhythm.",
        "monthly": true,
        "priceUsd": 500,
        "priceMaxUsd": 1500,
        "priceLabel": "$500 / mo – $1,500 / mo",
        "priceBdtLabel": "৳60,000 – ৳180,000 / mo",
        "time": "Starts in 7–14 days · monthly",
        "tech": "",
        "includes": [
          "Monthly content calendar: channels, cadence, topics, publishing plan",
          "Short-form video, reels / stories and branded graphics by tier",
          "Captions, hashtag and SEO research, scheduling",
          "Monthly performance report and next-month plan"
        ],
        "ladder": [
          [
            "Growth — $500/mo",
            "1–2 platforms · 10–12 posts · calendar + scheduling · GRO10X Growth Retainer anchor"
          ],
          [
            "Scale — $950/mo",
            "2–3 platforms · 20–30 posts + reels · community support · monthly report"
          ],
          [
            "Full System — $1,500/mo",
            "Multi-platform + video + ads creative support · strategy + reporting + quarterly review"
          ]
        ],
        "bounds": "Hard bounds: platform and post counts by tier. Content is shared for your approval before publishing. Ad spend is never included. Revisions: 1 round per batch, 2–4 business days.",
        "excludes": "Excludes: ad spend, influencer fees, product shoots, community crisis management. Prerequisites: account access, logo / photos, brand approvals contact.",
        "runningCost": "Third-party: ad spend from $500+ depending on platform, scheduling / stock tools if you want them in your name. GRO10X Growth Retainer is $500/month — this system starts there.",
        "bundle": "Bundle: UGC Engine batches feed this system; Brand Film gives it a hero asset every quarter.",
        "kw": [
          "social",
          "content system",
          "monthly",
          "retainer",
          "instagram",
          "tiktok",
          "calendar"
        ]
      },
      {
        "id": "pitchfilm",
        "name": "Pitch Film + Pack",
        "cat": "Pitch Systems",
        "desc": "Deck plus film, built as one story — for when the meeting matters and a PDF alone will not carry the room.",
        "monthly": false,
        "priceUsd": 650,
        "priceMaxUsd": 1950,
        "priceLabel": "$650 – $1,950",
        "priceBdtLabel": "৳78,000 – ৳234,000",
        "time": "10–21 days",
        "tech": "",
        "includes": [
          "Pitch narrative built once, used in both deck and film",
          "Investor / sponsor deck (up to 20 slides) + 90-sec pitch film",
          "Financial and market visuals consistent across both",
          "Rehearsal notes and Q&A one-pager (higher tiers)"
        ],
        "ladder": [
          [
            "Pack — $650",
            "Deck up to 15 slides + 60-sec film · 3 revisions"
          ],
          [
            "Room-Ready — $1,200",
            "Deck up to 20 slides + 90-sec film + summary · 4 revisions"
          ],
          [
            "Flagship — $1,950",
            "Full system + sponsor version + teasers · 5 revisions"
          ]
        ],
        "bounds": "Hard bounds: slide and duration caps by tier. One story, two formats — a second audience version (e.g. sponsor vs investor) is included only on Flagship.",
        "excludes": "Excludes: fundraising advice, investor introductions, legal / compliance sign-off. Prerequisites: verified numbers and claims, team bios, funding ask and use of funds.",
        "runningCost": "Third-party: data-room hosting if you need one, printing / travel for live pitch support quoted separately.",
        "bundle": "This is the bundle: Pitch System + Explainer craft in one. Bench reference: NHF Pitch Pack.",
        "kw": [
          "pitch",
          "investor",
          "fundrais",
          "nhf",
          "deck",
          "film",
          "proposal"
        ]
      }
    ],
    "addons": [
      {
        "id": "discovery",
        "name": "Paid Discovery — Media Audit & Blueprint",
        "monthly": false,
        "priceUsd": 150,
        "priceMaxUsd": 150,
        "priceLabel": "$150 · credited toward setup",
        "priceBdtLabel": "৳18,000",
        "desc": "Story audit, audience and channel plan, itemised fixed quote and production roadmap. Credited toward your $1,500 Transactional Setup when you proceed."
      },
      {
        "id": "care",
        "name": "Care — Content Retainer",
        "monthly": true,
        "priceUsd": 500,
        "priceMaxUsd": 500,
        "priceLabel": "$500 / month",
        "priceBdtLabel": "৳60,000 / mo",
        "desc": "GRO10X Growth Retainer: new content or film refresh every month, performance tuning and reporting, priority support and quarterly growth review."
      },
      {
        "id": "setup",
        "name": "Transactional Setup Anchor",
        "monthly": false,
        "priceUsd": 1500,
        "priceMaxUsd": 1500,
        "priceLabel": "$1,500 one-time",
        "priceBdtLabel": "৳180,000",
        "desc": "Your first custom GRO10X system, built and deployed — includes AI Diagnostic Audit, one custom pipeline or content system build, team onboarding and 30 days of post-launch support."
      }
    ],
    "faqs": [
      {
        "q": "How do Paid Discovery, Setup, and Retainer connect?",
        "a": "Start with a free AI Diagnostic Audit or $150 (~৳18,000) Paid Discovery (credited toward the $1,500 Transactional Setup). Ongoing monthly production runs on the $500/mo Growth Retainer."
      },
      {
        "q": "What are the hard scope boundaries?",
        "a": "Duration (30s/60s/90s+), slide counts (15/25), revision rounds, and aspect ratios (16:9, 9:16, 1:1) are fixed by tier before production starts."
      },
      {
        "q": "Are third-party media costs included?",
        "a": "Premium voice talent buyouts, stock/music licences for paid broadcast, printing, and ad spend are separate and quoted upfront in discovery."
      },
      {
        "q": "What is on the 10XM bench right now?",
        "a": "CFC Sponsor Film, PassKoro Explainer, and NHF Pitch Pack."
      }
    ]
  },
  "10xd": {
    "id": "10xd",
    "label": "10XD · Design",
    "shortLabel": "10XD",
    "functionCode": "Function 03",
    "leadName": "Nadia",
    "leadTitle": "Design Team Lead",
    "tagline": "How your brand looks, feels and is recognised — identity, UI/UX and AI imagery.",
    "bench": [
      "GRO10X Brand System",
      "Rishka Design Language",
      "Goli Fighter Roster"
    ],
    "heroImage": "/images/workforce/leads/nadia.jpg",
    "images": {
      "hero": "/images/workforce/10xd/hero.webp",
      "present": "/images/workforce/10xd/present.webp",
      "search": "/images/workforce/10xd/search.webp",
      "celebrate": "/images/workforce/10xd/celebrate.webp",
      "budget": "/images/workforce/10xd/budget.webp",
      "booking": "/images/workforce/10xd/booking.webp"
    },
    "introLines": {
      "greeting": "Welcome to 10XD. I'm the Design Lead at GRO10X. Identity, interfaces and imagery — how everything looks, feels and is recognised. Let's find the right design work for you, with clear scope and no surprises.",
      "discovery": "Tell me a little about you and your business first. The more I understand your audience, the better I can recommend — a logo alone, a full system, product UI, or imagery.",
      "services": "Here's the counter: ten productised design services, each with fixed scope boundaries — concepts, screens, revisions and files are defined before we start. Pick your main need.",
      "budget": "Let's talk budget and timeline honestly. Design ranges from a focused logo suite to a full brand and product system. Your range helps me recommend the right tier, not the biggest one.",
      "booking": "Choose your discovery call slot. This booking flow is a front-end request — we confirm by email and phone, and no payment is taken on this page."
    },
    "pricingNote": "Indicative GRO10X range — your fixed quote is confirmed in discovery, before any build starts.",
    "services": [
      {
        "id": "brand-starter",
        "name": "Brand Identity Starter",
        "cat": "Brand Identity",
        "desc": "A focused launch identity: logo direction, colour and type system, and the essentials to look credible from day one.",
        "monthly": false,
        "priceUsd": 295,
        "priceMaxUsd": 750,
        "priceLabel": "$295 – $750",
        "priceBdtLabel": "৳35,400 – ৳90,000",
        "time": "Typically 5–10 days by tier",
        "tech": "Illustrator · Figma · Brand guidelines PDF",
        "includes": [
          "Logo concepts and one refined primary mark",
          "Primary + secondary logo lockups",
          "Colour palette and typography system",
          "Social profile kit and basic mockups",
          "Source files: AI, EPS, SVG, PDF, PNG, JPG"
        ],
        "ladder": [
          [
            "Starter — $295",
            "1 concept direction · logo files · palette & fonts"
          ],
          [
            "Standard — $495",
            "2–3 concepts · variations · mini guidelines (8–12 pages)"
          ],
          [
            "Premium — $750",
            "3–5 concepts · full lockup system · guidelines + stationery"
          ]
        ],
        "bounds": "Concept count, revision rounds and guideline pages are fixed by tier. Starter includes 2 revision rounds; Standard 3; Premium includes structured refinement rounds. Extra concepts or a new direction is a new scope.",
        "excludes": "Excludes: naming, trademark search/filing, copywriting, packaging engineering and print production. You provide: business name, audience, competitors you admire, and any must-keep elements.",
        "runningCost": "Third-party costs are separate: premium font licences, stock photography and print/production are billed at cost or bought in your name. No hidden mark-up in your estimate.",
        "bundle": "Pairs well with: Logo Suite for a wider mark family, or Pitch Deck Design so fundraising uses the same system.",
        "kw": [
          "brand",
          "identity",
          "logo",
          "startup",
          "launch",
          "new business"
        ]
      },
      {
        "id": "full-brand",
        "name": "Full Brand System",
        "cat": "Brand Identity",
        "desc": "The complete identity system — strategy, logo family, guidelines and templates your whole team can use without guessing.",
        "monthly": false,
        "priceUsd": 950,
        "priceMaxUsd": 2800,
        "priceLabel": "$950 – $2,800",
        "priceBdtLabel": "৳114,000 – ৳336,000",
        "time": "Typically 2–4 weeks, phased",
        "tech": "Strategy workshop · Illustrator · Figma · 25+ page brand book",
        "includes": [
          "Positioning and competitor review",
          "Full logo family: primary, secondary, submark, favicon/app icon",
          "Colour, typography, iconography and imagery direction",
          "Comprehensive brand guidelines / brand book",
          "Stationery, social templates and launch mockups"
        ],
        "ladder": [
          [
            "Core — $950",
            "Logo family + palette/type + 15-page guidelines"
          ],
          [
            "System — $1,500",
            "GRO10X Transactional Setup anchor · full guidelines + stationery + social kit"
          ],
          [
            "Complete — $2,800",
            "Strategy + 25+ page brand book + templates + rollout support"
          ]
        ],
        "bounds": "Guideline page count, template count and revision rounds are fixed by tier. Rollout to new formats (packaging, signage, vehicle) is scoped separately after the core system is locked.",
        "excludes": "Excludes: trademark filing, legal clearance, photography shoots and print runs. You provide: decision-maker access, existing assets, and timely feedback at each gate.",
        "runningCost": "Third-party costs are separate: font licences for commercial use, stock/illustration licences, and any print or signage production.",
        "bundle": "Best bundled with: Design System so product UI inherits the brand, plus Design Care retainer for rollout.",
        "kw": [
          "brand",
          "system",
          "full",
          "guidelines",
          "rebrand",
          "identity"
        ]
      },
      {
        "id": "logo-suite",
        "name": "Logo Suite",
        "cat": "Brand Identity",
        "desc": "Just the mark, done properly: multiple concepts, a flexible lockup family, and clean vector files that scale from favicon to storefront.",
        "monthly": false,
        "priceUsd": 150,
        "priceMaxUsd": 550,
        "priceLabel": "$150 – $550",
        "priceBdtLabel": "৳18,000 – ৳66,000",
        "time": "Typically 3–7 days by tier",
        "tech": "Illustrator · Vector source files · Usage notes",
        "includes": [
          "Custom logo concepts (no templates, no clip-art)",
          "Full-colour, mono and transparent versions",
          "Vector and web-ready file set",
          "Mini usage notes: clear space, minimum size, do's and don'ts"
        ],
        "ladder": [
          [
            "Essential — $150",
            "1–2 concepts · PNG/JPG + 3D mockup preview"
          ],
          [
            "Suite — $320",
            "2–3 concepts · secondary mark · source files (AI/EPS/SVG)"
          ],
          [
            "Complete Suite — $550",
            "3–4 concepts · submark + app icon + favicon · usage guidelines"
          ]
        ],
        "bounds": "Hard boundaries: concept count by tier. Revisions apply to the chosen direction only — switching direction after approval counts as a new concept. Mascot or heavily illustrated marks are quoted separately.",
        "excludes": "Excludes: full brand guidelines, stationery and social kits (see Brand Identity Starter). You provide: name exactly as it should appear, tagline if any, and style references.",
        "runningCost": "Third-party costs: usually none. If a licensed font is used in the wordmark it is outlined for the logo; live-text font licences remain yours to buy if you need them.",
        "bundle": "Upgrade path: add Brand Identity Starter for palette, type and guidelines around the mark.",
        "kw": [
          "logo",
          "mark",
          "suite",
          "icon",
          "favicon"
        ]
      },
      {
        "id": "ux-audit",
        "name": "UI/UX Audit",
        "cat": "UI/UX & Product Design",
        "desc": "A paid, expert review of your live product or site — what is hurting conversion and usability, prioritised into a fix-first roadmap. Credited toward your build.",
        "monthly": false,
        "priceUsd": 150,
        "priceMaxUsd": 450,
        "priceLabel": "$150 – $450",
        "priceBdtLabel": "৳18,000 – ৳54,000",
        "time": "Typically 2–5 days by scope",
        "tech": "Heuristic review · Screen recording · Annotated report",
        "includes": [
          "Expert review of key pages and critical user journeys",
          "Annotated screenshots with severity and impact",
          "Fix-first summary: what to change first and why",
          "Roadmap that becomes your paid discovery scope"
        ],
        "ladder": [
          [
            "Snapshot — $150",
            "1 page / 1 journey · 5 prioritised findings"
          ],
          [
            "Standard — $295",
            "Up to 3 pages · 10 findings · mobile + desktop"
          ],
          [
            "Deep Audit — $450",
            "Up to 5 pages · 15 findings · conversion roadmap + workshop"
          ]
        ],
        "bounds": "Hard boundaries: page and finding counts by tier. This is an advisory review — it does not include redesign, coding, A/B testing or analytics account access work.",
        "excludes": "Excludes: implementation, user recruitment for moderated testing, and accessibility certification. You provide: live URL, target audience, and the one action you most want visitors to take.",
        "runningCost": "Third-party costs: none for the audit itself. Optional moderated user testing, if you choose it, is quoted separately including participant incentives.",
        "bundle": "This is your paid discovery: the audit fee is credited toward your GRO10X setup when you proceed to a build.",
        "kw": [
          "audit",
          "review",
          "ux",
          "conversion",
          "usability",
          "website review"
        ]
      },
      {
        "id": "web-ui",
        "name": "Web App UI",
        "cat": "UI/UX & Product Design",
        "desc": "High-fidelity Figma design for web apps and SaaS — user flows, screens and a clickable prototype your developers can build from.",
        "monthly": false,
        "priceUsd": 450,
        "priceMaxUsd": 1850,
        "priceLabel": "$450 – $1,850",
        "priceBdtLabel": "৳54,000 – ৳222,000",
        "time": "Typically 1–3 weeks by screen count",
        "tech": "Figma · User flows · Clickable prototype · Dev handoff",
        "includes": [
          "User flows and wireframes for core journeys",
          "High-fidelity UI for agreed screens",
          "Clickable Figma prototype",
          "Responsive behaviour notes (desktop + mobile)",
          "Developer-ready handoff with components and specs"
        ],
        "ladder": [
          [
            "Starter — $450",
            "Up to 5 screens · 1 core flow · prototype"
          ],
          [
            "Growth — $950",
            "Up to 10 screens · multiple flows · responsive states"
          ],
          [
            "Product — $1,850",
            "Up to 20 screens · full state coverage · handoff + design QA"
          ]
        ],
        "bounds": "Hard boundaries: screen count and flow count by tier. Design only — coding and front-end development are not included. Screens beyond the tier are added at an agreed per-screen rate.",
        "excludes": "Excludes: development, copywriting, illustration and icon sets beyond the agreed kit. You provide: feature list, content, brand assets (or add Brand Identity first), and reference products.",
        "runningCost": "Third-party costs are separate: Figma seats if you need your own workspace, premium stock or icon licences, and any paid plugins.",
        "bundle": "Pairs well with: Design System for reusable components, and Full Brand System so the product looks like your brand.",
        "kw": [
          "web app",
          "saas",
          "platform",
          "website",
          "ui",
          "dashboard",
          "product"
        ]
      },
      {
        "id": "mobile-ui",
        "name": "Mobile App UI",
        "cat": "UI/UX & Product Design",
        "desc": "iOS and Android app design in Figma — flows, screens and prototype, sized and specced for real devices.",
        "monthly": false,
        "priceUsd": 350,
        "priceMaxUsd": 1450,
        "priceLabel": "$350 – $1,450",
        "priceBdtLabel": "৳42,000 – ৳174,000",
        "time": "Typically 1–3 weeks by screen count",
        "tech": "Figma · iOS + Android patterns · Prototype link + exports",
        "includes": [
          "App user flows and navigation model",
          "High-fidelity screens for iOS and Android",
          "Clickable prototype",
          "PNG exports of every screen plus editable Figma file",
          "Empty, loading and error states for core screens"
        ],
        "ladder": [
          [
            "Starter — $350",
            "3 screens · core flow sketch · prototype"
          ],
          [
            "Standard — $750",
            "8 screens · full prototype · states included"
          ],
          [
            "Premium — $1,450",
            "15 screens · complete flow set · handoff pack"
          ]
        ],
        "bounds": "Hard boundaries: screen count by tier — 3 / 8 / 15. Tablet layouts, dark mode as a second theme, and app-store screenshot design are separate add-ons unless listed in your tier.",
        "excludes": "Excludes: app development, backend, store submission and ASO copy. You provide: feature brief, content, and any brand guidelines.",
        "runningCost": "Third-party costs are separate: stock imagery, icon/font licences, and your Apple/Google developer accounts if we support submission prep.",
        "bundle": "Pairs well with: Character/World Art for in-app illustration, and Design System to keep future screens consistent.",
        "kw": [
          "mobile",
          "app",
          "ios",
          "android",
          "ui"
        ]
      },
      {
        "id": "design-system",
        "name": "Design System",
        "cat": "UI/UX & Product Design",
        "desc": "The reusable Figma library — tokens, components and rules — so every new screen your team ships stays consistent and fast to build.",
        "monthly": false,
        "priceUsd": 650,
        "priceMaxUsd": 2200,
        "priceLabel": "$650 – $2,200",
        "priceBdtLabel": "৳78,000 – ৳264,000",
        "time": "Typically 2–4 weeks",
        "tech": "Figma variables & components · Auto Layout · Documentation",
        "includes": [
          "Colour, type and spacing tokens",
          "Component library with variants and Auto Layout",
          "Usage documentation and naming conventions",
          "Style guide pages inside Figma",
          "Handover session for your product/design team"
        ],
        "ladder": [
          [
            "Foundation — $650",
            "Tokens + core components (buttons, inputs, cards)"
          ],
          [
            "System — $1,250",
            "Full component set + patterns + documentation"
          ],
          [
            "Enterprise — $2,200",
            "Multi-brand / multi-theme system + governance + training"
          ]
        ],
        "bounds": "Hard boundaries: component count and theme count by tier. Building the system does not include redesigning every existing screen — migration of legacy screens is scoped per screen.",
        "excludes": "Excludes: front-end code component library (Storybook/React) unless separately scoped, and brand strategy (see Full Brand System). You provide: current Figma files and brand assets.",
        "runningCost": "Third-party costs: Figma organisation seats and any premium UI-kit licences you choose to adopt remain in your name.",
        "bundle": "Best after: Web App UI or Mobile App UI — we extract the system from real screens, not theory.",
        "kw": [
          "design system",
          "components",
          "figma",
          "ui kit",
          "tokens",
          "library"
        ]
      },
      {
        "id": "ai-pack",
        "name": "AI Imagery Pack",
        "cat": "AI Art & Imagery",
        "desc": "A curated pack of on-brand AI-generated visuals — campaign images, product scenes and social assets, art-directed and retouched by a human designer.",
        "monthly": false,
        "priceUsd": 120,
        "priceMaxUsd": 450,
        "priceLabel": "$120 – $450",
        "priceBdtLabel": "৳14,400 – ৳54,000",
        "time": "Typically 2–5 days by pack size",
        "tech": "Midjourney / DALL·E direction · Photoshop retouch · 4K upscales",
        "includes": [
          "Art direction from your brand palette and references",
          "Curated final images (not raw prompt dumps)",
          "High-resolution upscaled files (up to 4K)",
          "Commercial-use delivery pack (PNG/JPG)",
          "Light retouch and consistency pass"
        ],
        "ladder": [
          [
            "Starter — $120",
            "5 final images · 1 style direction"
          ],
          [
            "Campaign — $275",
            "12 final images · 2 style directions · social crops"
          ],
          [
            "Launch — $450",
            "25 final images · full campaign set · source prompts log"
          ]
        ],
        "bounds": "Hard boundaries: final image count by tier. AI output varies — we curate and retouch, but exact replication of a specific person's likeness requires your own photos and consent, and is reviewed case by case.",
        "excludes": "Excludes: photography shoots, 3D modelling, and video generation. You provide: brand references, campaign goal, and any product photos to match.",
        "runningCost": "Third-party costs are separate: AI tool subscriptions/credits used on your project and premium stock if we blend stock with AI are shown in your total-cost view.",
        "bundle": "Pairs well with: Brand Identity so imagery follows your system, and Pitch Deck Design for investor visuals.",
        "kw": [
          "ai",
          "imagery",
          "images",
          "art",
          "campaign",
          "social",
          "visuals"
        ]
      },
      {
        "id": "character-art",
        "name": "Character / World Art",
        "cat": "AI Art & Imagery",
        "desc": "Consistent characters and worlds for games, stories and brands — roster design, poses and environments in one recognisable style. Like our Goli Fighter Roster bench work.",
        "monthly": false,
        "priceUsd": 180,
        "priceMaxUsd": 650,
        "priceLabel": "$180 – $650",
        "priceBdtLabel": "৳21,600 – ৳78,000",
        "time": "Typically 5–12 days by roster size",
        "tech": "Concept art direction · Consistent character workflow · World sheets",
        "includes": [
          "Character concepts and one locked style direction",
          "Consistent character sheets (front/pose/expression by tier)",
          "World / environment key art",
          "High-resolution finals with commercial-use delivery"
        ],
        "ladder": [
          [
            "Single — $180",
            "1 character · concept + final sheet"
          ],
          [
            "Roster — $420",
            "Up to 4 characters · shared style · pose set"
          ],
          [
            "World — $650",
            "Roster + 2 environment key arts · style bible page"
          ]
        ],
        "bounds": "Hard boundaries: character count and environment count by tier. Animation, rigging and 3D are not included. Consistency is best-effort across poses — major outfit/identity changes count as a new character.",
        "excludes": "Excludes: voice, animation and game development. You provide: character briefs, story/world notes, and reference styles you like or want to avoid.",
        "runningCost": "Third-party costs are separate: AI generation credits and any licensed reference/font assets used in final art.",
        "bundle": "Pairs well with: AI Imagery Pack for campaign scenes featuring your characters.",
        "kw": [
          "character",
          "world",
          "game",
          "roster",
          "concept art",
          "illustration"
        ]
      },
      {
        "id": "pitch-deck",
        "name": "Pitch Deck Design",
        "cat": "Brand Identity",
        "desc": "Investor-ready decks that look like your brand and read like a story — designed slides, styled charts and a master you can reuse.",
        "monthly": false,
        "priceUsd": 250,
        "priceMaxUsd": 850,
        "priceLabel": "$250 – $850",
        "priceBdtLabel": "৳30,000 – ৳102,000",
        "time": "Typically 4–10 days by slide count",
        "tech": "PowerPoint / Google Slides master · Figma visuals · Chart styling",
        "includes": [
          "Custom slide layouts in your brand system",
          "Styled charts, tables and iconography",
          "Editable master file (PPTX) plus PDF export",
          "Investor narrative polish on structure (design-led)"
        ],
        "ladder": [
          [
            "Starter — $250",
            "Up to 5 slides · cover, problem, solution, pricing, contact"
          ],
          [
            "Investor — $495",
            "Up to 10 slides · + market, model, team, testimonials"
          ],
          [
            "Full Raise — $850",
            "Up to 15 slides · + financials, competition, roadmap · priority delivery"
          ]
        ],
        "bounds": "Hard boundaries: slide count by tier — 5 / 10 / 15. Financial modelling, market research and copywriting from scratch are not included; we design and structure the story you provide.",
        "excludes": "Excludes: writing your business plan, verifying market/financial claims, and printing. You provide: draft content, numbers, logo/brand assets (or add Brand Identity first).",
        "runningCost": "Third-party costs: premium stock photography and font licences for the deck master, if used, are billed at cost.",
        "bundle": "Pairs well with: Full Brand System first — the deck then inherits a credible identity.",
        "kw": [
          "pitch",
          "deck",
          "investor",
          "presentation",
          "slides",
          "fundraising"
        ]
      }
    ],
    "addons": [
      {
        "id": "discovery",
        "name": "Paid Discovery — Design Audit",
        "monthly": false,
        "priceUsd": 150,
        "priceMaxUsd": 150,
        "priceLabel": "$150 · credited toward setup",
        "priceBdtLabel": "৳18,000",
        "desc": "Expert audit + written scope + fixed quote + total-cost estimate. The fee is credited toward your GRO10X Transactional Setup ($1,500) when you proceed."
      },
      {
        "id": "care",
        "name": "Design Care — Growth Retainer",
        "monthly": false,
        "priceUsd": 500,
        "priceMaxUsd": 500,
        "priceLabel": "$500 / month",
        "priceBdtLabel": "৳60,000",
        "desc": "GRO10X Growth Retainer: ongoing design output every month — new screens, campaign assets, brand rollout, tuning and a quarterly review. Cancel with notice; no lock-in tricks."
      },
      {
        "id": "microsaas",
        "name": "Micro-SaaS Access",
        "monthly": false,
        "priceUsd": 49,
        "priceMaxUsd": 49,
        "priceLabel": "$49 / month",
        "priceBdtLabel": "৳5,880",
        "desc": "Self-serve access to the GRO10X micro-tool library for your team, with new tools as they ship and community support."
      }
    ],
    "faqs": [
      {
        "q": "How does the $150 Design Audit / Paid Discovery work?",
        "a": "A $150 (~৳18,000) Design Audit delivers a written scope, fixed quote, and fix-first roadmap — credited toward your $1,500 GRO10X Transactional Setup when you proceed."
      },
      {
        "q": "Do I get editable source files?",
        "a": "Yes — Brand/Logo tiers include AI/EPS/SVG/PDF vector masters, and UI/UX tiers deliver editable Figma files with components and dev handoff specs."
      },
      {
        "q": "What are the scope boundaries and exclusions?",
        "a": "Concept count, screen count (e.g., 3/8/15 or 5/10/20), and revision rounds are fixed by tier. Commercial font licences, stock photography, and AI tool credits are separate."
      },
      {
        "q": "What is on the 10XD bench right now?",
        "a": "GRO10X Brand System, Rishka Design Language, and Goli Fighter Roster."
      }
    ]
  },
  "10xbiz": {
    "id": "10xbiz",
    "label": "10XBIZ · Business & Analytics",
    "shortLabel": "10XBIZ",
    "functionCode": "Function 04",
    "leadName": "Faisal",
    "leadTitle": "Business & Analytics Lead",
    "tagline": "Decide with evidence, grow on numbers — research, data, deals and capability.",
    "bench": [
      "Shomvob Academy",
      "NHF Proposal",
      "Rishka Market Research"
    ],
    "heroImage": "/images/workforce/leads/faisal.jpg",
    "images": {
      "hero": "/images/workforce/10xbiz/hero.webp",
      "present": "/images/workforce/10xbiz/present.webp",
      "search": "/images/workforce/10xbiz/search.webp",
      "celebrate": "/images/workforce/10xbiz/celebrate.webp"
    },
    "mobileImages": {
      "hero": "/images/workforce/10xbiz/mob-hero.webp",
      "present": "/images/workforce/10xbiz/mob-present.webp",
      "search": "/images/workforce/10xbiz/mob-search.webp",
      "celebrate": "/images/workforce/10xbiz/mob-celebrate.webp"
    },
    "introLines": {
      "greeting": "Welcome to 10XBIZ. I am GRO10X's Business and Analytics Lead. This is the function that decides what gets built — and proves whether it worked. Let us start with a proper introduction.",
      "discovery": "Tell me about your business. Once I know where you stand, I can tell whether you need research, clean data, a stronger proposal, or a team that uses AI properly.",
      "services": "On the counter: ten productised services across research, data and capability. Every one has clear scope boundaries — markets, sources, dashboards, sessions — so you always know exactly what you are buying.",
      "budget": "Give me a realistic budget. A verified lead list and a board-level audit are different products at different prices, and I would rather match the scope to your number than oversell you.",
      "booking": "Book your diagnostic call and choose how you would like to handle payment. This booking flow reserves your slot; payment is confirmed with the team on the call, never charged silently here."
    },
    "pricingNote": "Indicative GRO10X pricing in USD. Your fixed quote is confirmed in the diagnostic before any build starts — no surprises after.",
    "services": [
      {
        "id": "audit",
        "name": "AI Diagnostic Audit",
        "cat": "Research & Intelligence",
        "desc": "We map your workflows, find the highest-value automation and growth points, and hand you a costed blueprint before anything is built.",
        "monthly": false,
        "priceUsd": 0,
        "priceMaxUsd": 650,
        "priceLabel": "Free screening · Deep audit $250 – $650",
        "priceBdtLabel": "Free – ৳78,000",
        "time": "Free screening: 1 call · Deep audit: 5–7 days",
        "tech": "Workflow mapping · ROI model · Tool & data review · GRO10X blueprint format",
        "includes": [
          "Free screening call — where AI can actually pay back in your business",
          "Deep audit: workflow-by-workflow automation map",
          "Costed blueprint with staged timeline and expected savings",
          "Go / no-go recommendation — we will tell you if a build is not worth it"
        ],
        "ladder": [
          [
            "Free — Screening",
            "1 call · opportunity scan · next-step recommendation"
          ],
          [
            "Deep — $250–$450",
            "Full workflow map + ROI model + blueprint"
          ],
          [
            "Board — $650",
            "Deep audit + leadership presentation + priority roadmap"
          ]
        ],
        "bounds": "Hard bounds: 1 business unit per audit. Screening covers up to 3 workflows; Deep covers up to 8 workflows and 2 data sources. Extra units or sites are a second audit.",
        "excludes": "Excludes: implementation (that is the build), paid data purchases, and on-site visits outside Dhaka. Prerequisite: one process owner available for two working sessions.",
        "runningCost": "No running cost for the audit itself. If the blueprint leads to a build, GRO10X Transactional Setup is $1,500 one-time and includes team onboarding, handover and 30 days of post-launch support.",
        "bundle": "Natural next step: Transactional Setup ($1,500) or a Growth Analytics Retainer",
        "kw": [
          "audit",
          "diagnostic",
          "ai",
          "automation",
          "workflow",
          "blueprint",
          "roi",
          "not sure",
          "start"
        ]
      },
      {
        "id": "market",
        "name": "Market Research Sprint",
        "cat": "Research & Intelligence",
        "desc": "A sourced, decision-ready market report: size, segments, trends, customer behaviour and where the real opportunity sits.",
        "monthly": false,
        "priceUsd": 195,
        "priceMaxUsd": 650,
        "priceLabel": "$195 – $650",
        "priceBdtLabel": "৳23,400 – ৳78,000",
        "time": "Overview 1–2 days · Full sprint 5–7 days",
        "tech": "Desk research · TAM / SAM / SOM sizing · SWOT & PESTLE · Visual report with charts",
        "includes": [
          "Market size, growth and segmentation with sources cited",
          "Customer and consumer analysis — who buys, why, and what stops them",
          "Trends, drivers and restraints, in plain language",
          "Strategic recommendations tied to the evidence, not opinions"
        ],
        "ladder": [
          [
            "Overview — $195",
            "1 market · size + trends + key players"
          ],
          [
            "Sprint — $395",
            "Overview + segments + customer analysis + SWOT/PESTLE"
          ],
          [
            "Executive — $650",
            "Sprint + TAM/SAM/SOM model + opportunity map + presentation"
          ]
        ],
        "bounds": "Hard bounds: 1 market / country per sprint and up to 3 customer segments. Primary research (surveys, interviews) is scoped separately. Report length follows the tier — Executive reports run long-form.",
        "excludes": "Excludes: paid database subscriptions, survey fieldwork costs, and translation. Prerequisite: your product, target customer and decision the report must support.",
        "runningCost": "No monthly running cost. Optional: a quarterly refresh under the Growth Analytics Retainer ($500/month) keeps the numbers current.",
        "bundle": "Pairs with: Competitor Intelligence + Proposal & Pitch Research for investor-ready packs",
        "kw": [
          "market",
          "research",
          "size",
          "tam",
          "validate",
          "idea",
          "launch",
          "segment",
          "industry"
        ]
      },
      {
        "id": "competitor",
        "name": "Competitor Intelligence",
        "cat": "Research & Intelligence",
        "desc": "A clear map of who you are really up against: offers, pricing, positioning, channels and the gaps they leave open for you.",
        "monthly": false,
        "priceUsd": 160,
        "priceMaxUsd": 600,
        "priceLabel": "$160 – $600",
        "priceBdtLabel": "৳19,200 – ৳72,000",
        "time": "Scan 2–3 days · Deep-dive 5–7 days",
        "tech": "Competitor profiling · Pricing & offer teardown · Channel and messaging audit · Gap analysis",
        "includes": [
          "Competitor profiles with offer, pricing and positioning teardown",
          "Strengths, weaknesses and where each rival is vulnerable",
          "Channel and content audit — where they win attention",
          "Your opening: the gap analysis and recommended counter-moves"
        ],
        "ladder": [
          [
            "Scan — $160",
            "Up to 3 competitors · offer + pricing map"
          ],
          [
            "Deep-Dive — $350",
            "Up to 5 competitors + channels + messaging + SWOT"
          ],
          [
            "War Room — $600",
            "Up to 8 competitors + customer-voice mining + quarterly update"
          ]
        ],
        "bounds": "Hard bounds: competitor count follows the tier (3 / 5 / 8). Public sources only — we do not use private, leaked or paywalled insider data. Mystery-shopping fieldwork is a separate scope.",
        "excludes": "Excludes: paid intelligence tools billed to you, and any non-public data. Prerequisite: your known competitor list — we extend it, we do not start from zero.",
        "runningCost": "No running cost for a one-off report. War Room updates run under the Growth Analytics Retainer ($500/month) if you want it continuous.",
        "bundle": "Pairs with: Market Research Sprint for the full picture",
        "kw": [
          "competitor",
          "competition",
          "rival",
          "pricing",
          "benchmark",
          "positioning"
        ]
      },
      {
        "id": "proposal",
        "name": "Proposal & Pitch Research",
        "cat": "Research & Intelligence",
        "desc": "The research and numbers behind a proposal or pitch that survives a boardroom: market evidence, financials and a sharp narrative.",
        "monthly": false,
        "priceUsd": 150,
        "priceMaxUsd": 600,
        "priceLabel": "$150 – $600",
        "priceBdtLabel": "৳18,000 – ৳72,000",
        "time": "Proposal support 3–5 days · Full pack 7–10 days",
        "tech": "Investor research · Financial projections (3–5 yr) · Business plan structure · Pitch narrative",
        "includes": [
          "Market and competitor evidence section, fully sourced",
          "Assumption-based financial projections in an editable model",
          "Executive summary and narrative that leads with the opportunity",
          "Pitch-deck content outline your design team can build from"
        ],
        "ladder": [
          [
            "Support — $150",
            "Research pack for 1 proposal · evidence + sources"
          ],
          [
            "Standard — $350",
            "Research + 3-year projections + executive summary"
          ],
          [
            "Investor Pack — $600",
            "Full plan research + 5-year model + pitch narrative + KPI set"
          ]
        ],
        "bounds": "Hard bounds: 1 proposal or 1 funding ask per pack. Financial models are assumption-based — your assumptions, documented. Deck design itself belongs to 10XD; this pack delivers researched content.",
        "excludes": "Excludes: legal review, audited financials, and guaranteed outcomes — no honest researcher can promise funding. Prerequisite: your offer, ask amount and any existing financials.",
        "runningCost": "No running cost. Revisions beyond the agreed rounds (3 / 5 / 7 by tier) are billed as a small follow-on scope.",
        "bundle": "On the bench now: NHF Proposal — this is exactly the kind of pack we build",
        "kw": [
          "proposal",
          "pitch",
          "investor",
          "funding",
          "business plan",
          "grant",
          "deck",
          "nhf"
        ]
      },
      {
        "id": "lead",
        "name": "Lead & Deal Research",
        "cat": "Research & Intelligence",
        "desc": "A verified, targeted prospect list you can contact the same week: decision-makers, companies and the context to open the conversation.",
        "monthly": false,
        "priceUsd": 50,
        "priceMaxUsd": 350,
        "priceLabel": "$50 – $350",
        "priceBdtLabel": "৳6,000 – ৳42,000",
        "time": "Pilot 24–48 hrs · Full list 3–5 days",
        "tech": "ICP definition · Verified business emails · LinkedIn profiles · Source URL on every row",
        "includes": [
          "Ideal-customer profile agreed before research starts",
          "Verified contacts: name, role, company, public email, LinkedIn",
          "Source URL on every row so your team can check any lead",
          "Delivered as CSV / Excel / Google Sheets, ready for your CRM"
        ],
        "ladder": [
          [
            "Pilot — $50",
            "50 verified leads · test the quality first"
          ],
          [
            "Targeted — $150",
            "250 leads · niche filters + LinkedIn + verification"
          ],
          [
            "Decision-Maker — $350",
            "500 leads · C-level / VP focus + company data + enrichment"
          ]
        ],
        "bounds": "Hard bounds: lead count follows the tier (50 / 250 / 500). Public business data only — no personal emails or private numbers. Verification depends on accessible sources; bounce-prone rows are flagged, not hidden.",
        "excludes": "Excludes: outreach sending, CRM licences and data-tool subscriptions billed to you. Sales results are never guaranteed — we guarantee the research quality, not replies. Prerequisite: your ICP and target geography.",
        "runningCost": "No running cost for a one-off list. Monthly list building runs under the Growth Analytics Retainer ($500/month).",
        "bundle": "Pairs with: 10XDev WhatsApp Lead Engine to work the list automatically",
        "kw": [
          "lead",
          "prospect",
          "deal",
          "b2b",
          "sales pipeline",
          "email list",
          "outreach",
          "client"
        ]
      },
      {
        "id": "dashboard",
        "name": "Data Dashboard",
        "cat": "Data & Analytics",
        "desc": "One live dashboard your team actually opens every morning: sales, operations and marketing numbers in a single view.",
        "monthly": false,
        "priceUsd": 150,
        "priceMaxUsd": 750,
        "priceLabel": "$150 – $750",
        "priceBdtLabel": "৳18,000 – ৳90,000",
        "time": "Single dashboard 3–5 days · Multi-source 7–10 days",
        "tech": "Power BI · Tableau · Looker Studio · Excel / Sheets · SQL",
        "includes": [
          "Interactive dashboard built around your real KPIs",
          "Data cleaning and modelling for the agreed sources",
          "Filters and drill-downs your team can use without training",
          "Handover walkthrough so the numbers are trusted, not feared"
        ],
        "ladder": [
          [
            "Core — $150",
            "1 dashboard · 1 data source · monthly refresh"
          ],
          [
            "Live — $400",
            "Up to 3 sources · auto-refresh · KPI alerts"
          ],
          [
            "Executive — $750",
            "Up to 5 sources · multi-team rollup · AI narrative summary + pacing alerts"
          ]
        ],
        "bounds": "Hard bounds: source count follows the tier (1 / 3 / 5) and one dashboard family per build. New data sources or a second department's dashboard are a follow-on scope.",
        "excludes": "Excludes: BI tool licences (Power BI Pro, Tableau) billed to you, and fixing source-system data quality beyond agreed cleaning. Prerequisite: access to your data — Sheet, CRM, database or exports.",
        "runningCost": "Running cost: your BI licence, if any (Looker Studio is free; Power BI Pro is per-user). Optional care under the Growth Analytics Retainer ($500/month).",
        "bundle": "Pairs with: Analytics Setup so the data feeding it is accurate",
        "kw": [
          "dashboard",
          "power bi",
          "tableau",
          "report",
          "kpi",
          "data",
          "visual",
          "chart"
        ]
      },
      {
        "id": "analytics",
        "name": "Analytics Setup",
        "cat": "Data & Analytics",
        "desc": "Tracking you can trust: GA4, Tag Manager and conversion events set up properly, so every growth decision rests on real numbers.",
        "monthly": false,
        "priceUsd": 75,
        "priceMaxUsd": 350,
        "priceLabel": "$75 – $350",
        "priceBdtLabel": "৳9,000 – ৳42,000",
        "time": "Core setup 1–2 days · Full hub 3–5 days",
        "tech": "GA4 · Google Tag Manager · Search Console · Meta Pixel / CAPI · Looker Studio",
        "includes": [
          "GA4 property and Tag Manager configured against your real business events",
          "Key conversion events: leads, purchases, bookings",
          "E-commerce tracking with revenue on every purchase (higher tiers)",
          "Verification walkthrough — you see the data arrive, live"
        ],
        "ladder": [
          [
            "Core — $75",
            "GA4 + GTM + 3 key events"
          ],
          [
            "E-commerce — $200",
            "Core + full purchase tracking + ad-platform pixels"
          ],
          [
            "Analytics Hub — $350",
            "E-commerce + Google Ads linking + Looker Studio executive dashboard"
          ]
        ],
        "bounds": "Hard bounds: 1 website or app per setup and the event count in your tier. Server-side tracking and multi-domain setups are quoted after the diagnostic. Google controls indexing and rankings — setup never guarantees either.",
        "excludes": "Excludes: ad spend, tag fixes inside third-party apps you do not control, and historical data migration. Prerequisite: admin access to your site, GA4 and GTM.",
        "runningCost": "GA4, GTM and Looker Studio are free tools. Paid extras, if you choose them (for example server-side hosting), are billed at cost and flagged in the diagnostic.",
        "bundle": "Pairs with: Data Dashboard + Growth Analytics Retainer for a full measurement system",
        "kw": [
          "analytics",
          "ga4",
          "tracking",
          "google analytics",
          "conversion",
          "tag manager",
          "pixel",
          "measure"
        ]
      },
      {
        "id": "workaudit",
        "name": "AI Workflow Audit",
        "cat": "Data & Analytics",
        "desc": "A focused audit of one operation — sales follow-up, support, reporting, content — showing exactly where AI saves hours and what it returns.",
        "monthly": false,
        "priceUsd": 150,
        "priceMaxUsd": 600,
        "priceLabel": "$150 – $600",
        "priceBdtLabel": "৳18,000 – ৳72,000",
        "time": "Single workflow 3–4 days · Department 7 days",
        "tech": "Process mapping · Time-cost analysis · Tool review · Automation blueprint",
        "includes": [
          "Step-by-step map of the workflow as it really runs today",
          "Hours and cost per step — where the waste actually is",
          "AI and automation points ranked by payback",
          "Blueprint with build options, including the GRO10X $1,500 setup path"
        ],
        "ladder": [
          [
            "Single — $150",
            "1 workflow · waste map + top 3 automation points"
          ],
          [
            "Department — $350",
            "Up to 3 workflows + full time-cost model"
          ],
          [
            "Transformation — $600",
            "Department + blueprint + staged build roadmap + team briefing"
          ]
        ],
        "bounds": "Hard bounds: workflow count follows the tier (1 / 3 / 3 + roadmap). This is an audit, not a build — implementation is quoted separately so the numbers stay honest.",
        "excludes": "Excludes: staff interviews beyond the agreed sessions and confidential payroll data (ranges are enough). Prerequisite: one workflow owner and sample volumes.",
        "runningCost": "No running cost. On the bench now: Shomvob Academy began with exactly this kind of workflow review.",
        "bundle": "Natural next step: Transactional Setup ($1,500) to build what the audit proves",
        "kw": [
          "workflow",
          "audit",
          "process",
          "efficiency",
          "hours",
          "cost saving",
          "operations",
          "automate"
        ]
      },
      {
        "id": "training",
        "name": "Capability Training",
        "cat": "Capability Development & Training",
        "desc": "Practical AI training for your team, built on their real work: live sessions, a prompt library and a guide they keep using after we leave.",
        "monthly": false,
        "priceUsd": 150,
        "priceMaxUsd": 800,
        "priceLabel": "$150 – $800",
        "priceBdtLabel": "৳18,000 – ৳96,000",
        "time": "Single session 1 day · Programme 2–4 weeks",
        "tech": "ChatGPT · Claude · Gemini · NotebookLM · Your existing tools first",
        "includes": [
          "Live, hands-on session tailored to your team's actual tasks",
          "Prompt library built from your real workflows",
          "Recorded session plus a step-by-step written guide",
          "Safe-use rules: what is fine to paste into AI, and what never is"
        ],
        "ladder": [
          [
            "Starter — $150",
            "1 live session (up to 10 people) + prompt library + recording"
          ],
          [
            "Team — $450",
            "2 sessions + custom workflow examples + 30 days of follow-up support"
          ],
          [
            "Programme — $800",
            "Half-day workshop + team builds + AI usage policy draft + progress review"
          ]
        ],
        "bounds": "Hard bounds: participant count and session count follow the tier. We train on the tools you already pay for — no new software is forced on your team. On-site delivery outside Dhaka adds travel at cost.",
        "excludes": "Excludes: tool subscriptions (your ChatGPT / Claude plans stay yours) and venue costs for on-site sessions. Prerequisite: each participant brings one real, tedious task from their own week.",
        "runningCost": "No running cost. Refresher sessions and new-joiner training run under the Growth Analytics Retainer ($500/month) or Micro-SaaS Access ($49/month) for self-serve tools.",
        "bundle": "On the bench now: Shomvob Academy — capability building is core 10XBIZ work",
        "kw": [
          "training",
          "team",
          "workshop",
          "capability",
          "teach",
          "learn",
          "staff",
          "academy",
          "course"
        ]
      },
      {
        "id": "retainer",
        "name": "Growth Analytics Retainer",
        "cat": "Data & Analytics",
        "desc": "Your ongoing measurement and insight layer: dashboards maintained, numbers reviewed monthly, and the next growth move always evidence-based.",
        "monthly": false,
        "priceUsd": 500,
        "priceMaxUsd": 500,
        "priceLabel": "$500 / month",
        "priceBdtLabel": "৳60,000",
        "time": "Monthly · Quarterly growth review included",
        "tech": "Dashboard care · Monthly insight report · Experiment tracking · Priority support channel",
        "includes": [
          "Dashboards and tracking maintained and extended",
          "One new analysis or automation improvement every month",
          "Monthly performance report in plain language",
          "Quarterly growth review with the 10XBIZ lead"
        ],
        "ladder": [
          [
            "Retainer — $500/mo",
            "Dashboard care + monthly report + 1 improvement"
          ],
          [
            "Retainer + Research — scoped",
            "Adds a quarterly market or competitor refresh"
          ],
          [
            "Retainer + Training — scoped",
            "Adds refresher sessions for new joiners"
          ]
        ],
        "bounds": "Hard bounds: 1 improvement per month and the dashboards built with us. Larger builds are quoted as projects so the retainer stays predictable. Cancel with one month's notice.",
        "excludes": "Excludes: ad spend, tool licences and new full-scale builds. Prerequisite: an existing dashboard or analytics setup — or we build one first.",
        "runningCost": "This is the running cost, made predictable: $500/month, matching GRO10X's Growth Retainer. Micro-SaaS Access ($49/month) is the lighter self-serve alternative.",
        "bundle": "This is GRO10X's Growth Retainer — the same plan on our main site",
        "kw": [
          "retainer",
          "monthly",
          "ongoing",
          "growth",
          "report",
          "insight",
          "care",
          "support"
        ]
      }
    ],
    "addons": [
      {
        "id": "screening",
        "name": "Free AI Diagnostic Screening",
        "monthly": false,
        "priceUsd": 0,
        "priceMaxUsd": 0,
        "priceLabel": "Free",
        "priceBdtLabel": "Free",
        "desc": "A screening call with the 10XBIZ team: we scan your workflows, name the highest-value opportunity and recommend the next step. No obligation to build."
      },
      {
        "id": "microsaas",
        "name": "Micro-SaaS Access",
        "monthly": false,
        "priceUsd": 49,
        "priceMaxUsd": 49,
        "priceLabel": "$49 / month",
        "priceBdtLabel": "৳5,880",
        "desc": "Self-serve access to the GRO10X micro-tool library — new tools as they ship, community support, cancel anytime. The light way to start using our systems daily."
      },
      {
        "id": "setup",
        "name": "Transactional Setup — First AI Build",
        "monthly": false,
        "priceUsd": 1500,
        "priceMaxUsd": 1500,
        "priceLabel": "$1,500 one-time",
        "priceBdtLabel": "৳180,000",
        "desc": "When research says build: your first custom AI system, built and deployed. Includes the AI Diagnostic Audit, one custom pipeline or agent build, team onboarding and handover, and 30 days of post-launch support."
      }
    ],
    "faqs": [
      {
        "q": "Can we start with a free screening?",
        "a": "Yes — 10XBIZ begins with a Free AI Diagnostic Screening call to scan up to 3 workflows and identify the highest-ROI move before any paid commitment."
      },
      {
        "q": "How do you verify market and lead data?",
        "a": "We use public, verifiable sources with source URLs on every lead row and citations on research. Anything unverified is explicitly labeled as an estimate."
      },
      {
        "q": "Are BI or data tool licences included?",
        "a": "Looker Studio, GA4, and GTM are free; paid BI seats (Power BI Pro, Tableau) or paid database subscriptions are billed at cost in your name."
      },
      {
        "q": "What is on the 10XBIZ bench right now?",
        "a": "Shomvob Academy (capability), NHF Proposal (deal research), and Rishka Market Research (intelligence)."
      }
    ]
  }
};
})(typeof window !== "undefined" ? window : globalThis);
