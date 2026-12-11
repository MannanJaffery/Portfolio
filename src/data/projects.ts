import { projectTech as t } from "@/data/tech";
import type { TechItem } from "@/data/tech";

export type ProjectCategory = "AI" | "Full-Stack" | "Automation";

export interface DeepDiveTab {
  id: string;
  label: string;
  title: string;
  summary: string;
  points: string[];
}

export interface Project {
  slug: string;
  name: string;
  imgSrc: string;
  description: string;
  category: ProjectCategory;
  /** Short role / context line shown on the detail page. */
  role: string;
  techStack: TechItem[];
  liveLink?: string;
  githubLink?: string;
  about: string;
  features: string[];
  /** Optional tabbed deep-dive (used for the larger platform case study). */
  deepDive?: DeepDiveTab[];
  /** Appears in the homepage featured strip. */
  featured?: boolean;
  /** Optional extra screenshots shown on the detail page. */
  gallery?: { src: string; alt: string; caption: string }[];
}

export const projects: Project[] = [
  {
    slug: "orbitlabx",
    name: "OrbitLabX",
    imgSrc: "/projects/orbitlabx.jpg",
    category: "AI",
    role: "Full Stack & AI Engineer · Feb 2026 – Present · Remote",
    description:
      "An AI-driven global mobility intelligence platform for digital nomads and expats: location data, a live intelligence feed, a community and an agentic AI assistant in one product.",
    about:
      "OrbitLabX helps people decide where to live, work and travel. I led the frontend architecture for the MVP in Next.js, then widened into the data and AI layers: dashboards for proprietary metrics, crowdsourced reviews and ratings, and an agentic assistant (Vaino AI) that answers relocation questions with real-time context. The source is private, so this page describes the product and my part in it, not the code.",
    features: [
      "Location intelligence: explore, compare and score cities and countries, with cost-of-living calculators, indices and a clustered interactive map",
      "Orbit Intel: a news, OSINT and GEOINT feed fed by a multi-source pipeline (search, LLM editing, embedding-based dedup, structured event feeds)",
      "Vaino AI: a streaming conversational assistant with persistent sessions, built around agentic workflows",
      "Community: hubs with chat, groups, events, member profiles, posts and direct messages",
      "Travel tools: flights, hotels, taxis and tours with usage quotas",
      "Platform: Stripe memberships, Supabase auth and onboarding, role-based dashboards, an article editor and PostHog/GA4 analytics",
    ],
    deepDive: [
      {
        id: "product",
        label: "Product",
        title: "One place to decide where to live",
        summary:
          "The core product turns scattered relocation research into comparable, scored data.",
        points: [
          "Explore and compare pages for cities and countries with side-by-side metrics",
          "Cost-of-living calculator with city and country pages and a published methodology",
          "Indices for proprietary metrics, shown in data-rich dashboards",
          "Interactive map with marker clustering built on MapLibre",
        ],
      },
      {
        id: "ai",
        label: "AI",
        title: "Vaino AI and agentic workflows",
        summary:
          "A conversational layer that answers with context instead of generic advice.",
        points: [
          "Agentic workflows (LangChain, Agno) behind a conversational UI",
          "Server-sent-event streaming, persistent chat sessions and history",
          "Multi-LLM orchestration across providers, so the model can change without rewriting the product",
          "Real-time, context-aware travel and relocation insights",
        ],
      },
      {
        id: "data",
        label: "Data",
        title: "Orbit Intel pipeline",
        summary:
          "Machine-sourced signals and editorial news share one record type, so the feed, map and AI read the same data.",
        points: [
          "Search and LLM editing for news, with semantic dedup against recent articles",
          "Structured event adapters (earthquakes, wildfires, disasters, advisories, RSS)",
          "Severity and confidence indicators with multi-source corroboration",
          "FastAPI and Supabase APIs tuned for low-latency fetching and state management",
        ],
      },
      {
        id: "community",
        label: "Community",
        title: "Crowdsourced data and social layer",
        summary:
          "Reviews, ratings and discussions give the platform data no scraper can supply.",
        points: [
          "Reviews, ratings and discussions that feed the metrics",
          "Hubs with real-time chat, groups and events",
          "Member profiles, saved items and direct messages",
        ],
      },
      {
        id: "platform",
        label: "Platform",
        title: "Shipping it as a real product",
        summary:
          "The unglamorous work that makes an MVP something people can pay for and rely on.",
        points: [
          "Stripe subscriptions and billing management",
          "Supabase authentication, invites and onboarding flows",
          "Role-based dashboards for different admin and partner types",
          "PostHog and GA4 instrumentation, plus legal and policy pages",
        ],
      },
    ],
    techStack: [t.nextjs, t.react, t.typescript, t.tailwindcss, t.fastapi, t.supabase, t.langchain, t.agno, t.stripe, t.maplibre, t.posthog],
    liveLink: "https://orbitlabx.com",
    featured: true,
  },
  {
    slug: "guitar-chord-recognition",
    name: "Guitar Chord Recognition",
    imgSrc: "/projects/guitar-chord-recognition.jpg",
    category: "AI",
    role: "Solo project · ML and computer vision · Nov – Dec 2026",
    description:
      "Real-time guitar chord recognition from a webcam and a microphone, built on fretboard geometry and audio chromagrams instead of raw pixels.",
    about:
      "The first version was a single image CNN. It scored 93.7% on a public test set and 0 of 4 on a real webcam, because it had learned the room and the lighting instead of finger positions. I rebuilt it as a pipeline: find the fretboard, map each fingertip to a string and fret, and classify the chord from that tab. A separate audio model reads a harmonic chromagram from the microphone, and the two are fused live in an app deployed on Streamlit Cloud.",
    features: [
      "Geometry-first vision: a ResNet-18 heatmap model (NeckNet) finds the fretboard corners, and a homography maps fingertips to string and fret positions",
      "Chord classifier on fingertip tab coordinates, with an open-position gate and a novelty filter that refuses unfamiliar hand shapes: 79.1% on unseen takes (leave-one-take-out over 28 takes)",
      "Audio mode: a 50-dimension harmonic chromagram with a random forest, 86.3% on my own recordings and 85.9% across 7 guitarists",
      "Fretboard detector at 85.8% to 87.5% IoU on a held-out take",
      "Live late fusion of both streams, with a switchable video and audio mode",
      "Recording and labelling tools for my own dataset, plus unit tests for the geometry and audio pipelines",
    ],
    gallery: [
      {
        src: "/projects/guitar/vision-c.jpg",
        alt: "Vision mode detecting the chord C",
        caption: "Vision mode: chord C, with the fretboard and fingertip positions tracked",
      },
      {
        src: "/projects/guitar/vision-d.jpg",
        alt: "Vision mode detecting the chord D",
        caption: "Vision mode: chord D at 98%, fingertips mapped to string and fret",
      },
      {
        src: "/projects/guitar/audio-c.jpg",
        alt: "Audio mode detecting the chord C",
        caption: "Audio mode: chord C from the harmonic chromagram",
      },
      {
        src: "/projects/guitar/audio-am.jpg",
        alt: "Audio mode detecting the chord A minor",
        caption: "Audio mode: A minor, separated from A major by pitch-class energy",
      },
    ],
    techStack: [t.python, t.pytorch, t.opencv, t.mediapipe, t.scikitlearn, t.streamlit],
    liveLink: "https://guitar-chord-recognition-wh6zytee5xy6j6pqgneznb.streamlit.app/",
    githubLink: "https://github.com/MannanJaffery/Guitar-Chord-Recognition",
    featured: true,
  },
  {
    slug: "ideon",
    name: "Ideon",
    imgSrc: "/projects/ideon.jpg",
    category: "AI",
    role: "Team project (2 members) · RAG, Docker and Kubernetes · Dec 2026",
    description:
      "A multi-agent platform that grades a project idea GO, PIVOT or NO-GO from retrieved evidence, built as nine services on Docker and Kubernetes with full CI/CD.",
    about:
      "Ideon takes a project idea and returns one of four verdicts with the evidence behind it. Language models only produce evidence-cited scores. A deterministic rules engine with no LLM in it turns those scores into the verdict, so the same input always gives the same output. The evidence comes from a knowledge base of 2,740 cards from Hacker News, GitHub, Product Hunt and Y Combinator, searched with hybrid BM25 and vector retrieval. Most of the work was systems work: splitting fourteen modules into nine services, containerising them, deploying them to Kubernetes and gating every change with tests and evaluation. I built it with a teammate and with AI coding assistants, which the repo logs openly. My areas were the architecture, the verdict engine and orchestrator, the React UI, the fine-tuning and human-reviewed labels, and verifying the Kubernetes and Jenkins deployment. The split of work is in the repo's contribution table.",
    features: [
      "Hybrid RAG: BM25 and Qdrant vectors fused with reciprocal rank fusion and reranked, scoring Recall@5 0.90 and MRR@5 0.81 over 30 queries on the 2,740-card snapshot, enforced as a CI regression gate",
      "Multi-agent reasoning: Ideator, Gap Analyst and Skeptic agents, six cited dimension scorers and a critic, with input and output rails and clearly labelled offline fallbacks",
      "Deterministic verdict engine: four hard gates, a weighted score, thresholds read from a ConfigMap and a 14-run sensitivity check, unit-tested with no LLM in the loop",
      "Docker: ten non-root images with health checks, tagged by commit SHA, plus a Compose stack with health-gated start order and a volume for every piece of state",
      "Kubernetes: 13 workloads and 14 pods in one namespace, with zero-downtime rolling updates, probes, an autoscaler on the gateway, StatefulSets for Postgres and Qdrant, and CronJobs for the data scouts",
      "Network isolation: a default-deny NetworkPolicy with one internet exit, where 10 of 10 policy checks pass on a real cluster",
      "CI/CD: GitHub Actions gates every pull request, including a Trivy scan of all ten images, and Jenkins builds, deploys, smoke-tests and evaluates main",
      "Observability: step-level traces, cost and latency, per-run budgets that pause for approval, and drift reports after each data refresh",
    ],
    gallery: [
      {
        src: "/projects/ideon/kubernetes-topology.jpg",
        alt: "Kubernetes topology of the Ideon namespace",
        caption: "Kubernetes topology: deployments, StatefulSets, CronJobs, config and NetworkPolicy",
      },
      {
        src: "/projects/ideon/cicd-pipeline.jpg",
        alt: "CI/CD pipeline with GitHub Actions and Jenkins",
        caption: "CI/CD: GitHub Actions gates pull requests, Jenkins delivers main to the cluster",
      },
      {
        src: "/projects/ideon/networkpolicy-checks.jpg",
        alt: "NetworkPolicy checks all passing",
        caption: "NetworkPolicy checks: 10 of 10 pass, and only the tool layer reaches the internet",
      },
      {
        src: "/projects/ideon/retrieval-eval.jpg",
        alt: "Retrieval baseline output",
        caption: "Retrieval baseline: Recall@5 0.90 and MRR@5 0.81, used as a build gate",
      },
      {
        src: "/projects/ideon/verdict-card.jpg",
        alt: "Ideon verdict card",
        caption: "A verdict card: hard gates, six dimension scores and linked evidence",
      },
    ],
    deepDive: [
      {
        id: "rag",
        label: "RAG",
        title: "Hybrid retrieval over a public evidence base",
        summary:
          "Every verdict cites retrieved evidence, so retrieval quality is measured instead of assumed.",
        points: [
          "2,740 evidence cards from Hacker News, GitHub, Product Hunt and Y Combinator, gathered by scheduled scout jobs through official APIs, with robots.txt honoured",
          "BM25 and dense vectors are fused with reciprocal rank fusion (k = 60), then the top 30 go to a lexical reranker, with a cross-encoder available as an option",
          "Qdrant serves the vector side, with a persisted index as a fallback when it is unreachable",
          "Recall@5 0.90 and MRR@5 0.81 on 30 queries; the build fails if Recall@5 drops below 0.88",
          "Stated limits: the numbers use a hashed bag-of-words embedder, and I did not run ablations against vector-only or keyword-only search",
        ],
      },
      {
        id: "docker",
        label: "Docker",
        title: "Ten images, built to be run anywhere",
        summary:
          "One Dockerfile per deployable unit, with the same images used locally, in CI and in the cluster.",
        points: [
          "Python services use multi-stage builds on python:3.12-slim; the React UI is built with Node and served by unprivileged nginx",
          "Everything runs as a non-root user and every image declares a HEALTHCHECK",
          "Images are tagged by commit SHA, never a floating tag, and a dirty working tree gets a -dirty suffix",
          "Compose stack with Postgres 16, Redis 7 and Qdrant, health-gated start order, named volumes for all state and host ports bound to localhost",
          "A separate evaluation image runs the regression gate the same way in CI, in Jenkins and as a Kubernetes Job",
        ],
      },
      {
        id: "kubernetes",
        label: "Kubernetes",
        title: "Thirteen workloads in one namespace",
        summary:
          "The cluster layout enforces the architecture's rules instead of only describing them.",
        points: [
          "Rolling updates with maxUnavailable 0, so a bad image never becomes Ready and the old pods keep serving",
          "Readiness and liveness probes on every service, and a HorizontalPodAutoscaler on the gateway from 2 to 5 replicas",
          "Postgres and Qdrant as StatefulSets, volume claims for the knowledge base, traces and run state, and CronJobs for the scouts with concurrency forbidden",
          "Default-deny NetworkPolicy: only the tool layer can reach the internet, and the UI can reach only the gateway, verified by a script",
          "Pod hardening with non-root users, a seccomp profile, dropped capabilities and no privilege escalation; thresholds live in ConfigMaps and secrets are generated at deploy time, never committed",
          "A rollback demo deploys a deliberately broken image, shows it never becomes Ready, then restores the previous one with rollout undo",
        ],
      },
      {
        id: "cicd",
        label: "CI/CD",
        title: "Gates before merge, delivery after",
        summary:
          "Two pipelines with separate jobs: GitHub Actions protects main, Jenkins delivers it.",
        points: [
          "GitHub Actions runs lint, type checks, service tests, the retrieval and verdict evaluation gates, UI tests and a build",
          "A matrix builds all ten images and runs Trivy, failing on any critical vulnerability that has a fix",
          "kubeconform validates every Kubernetes manifest in strict mode",
          "Jenkins builds and tags by SHA, pushes to a registry, deploys with kubectl, waits on every rollout, smoke-tests the cluster and runs the nightly evaluation, with a rollback step on failure",
          "Getting Jenkins green surfaced three real bugs: an outdated base image, a Debian package with no Docker CLI, and scripts committed without the executable bit",
        ],
      },
    ],
    techStack: [t.python, t.fastapi, t.react, t.typescript, t.postgresql, t.redis, t.qdrant, t.docker, t.kubernetes, t.jenkins, t.githubactions],
    githubLink: "https://github.com/MannanJaffery/Ideon",
    featured: true,
  },
  {
    slug: "bbdc-slot-finder",
    name: "BBDC Slot Finder",
    imgSrc: "/projects/bbdc-slot-finder.jpg",
    category: "Automation",
    role: "Solo project · Python automation",
    description:
      "A real-time appointment monitor and auto-booking bot with concurrent browser sessions, AI-assisted CAPTCHA solving and instant alerts.",
    about:
      "Booking slots at a popular centre means refreshing a page for days. This bot watches for openings, grabs them the moment they appear and keeps working through logouts and failures. It runs several browser sessions at once, keeps its login alive and has a small desktop GUI to control it.",
    features: [
      "Concurrent multi-session browser automation with Playwright and persistent authentication",
      "AI-assisted CAPTCHA recognition through the OpenAI API",
      "Retry logic and session recovery so a dropped login or failed step does not end the run",
      "Date selection logic to target preferred slots, with instant Telegram notifications",
      "Modular design: separate workers, CAPTCHA, date-selection, logging and notifier modules",
      "Desktop GUI manager for starting and stopping sessions",
    ],
    techStack: [t.python, t.playwright, t.openai],
    githubLink: "https://github.com/MannanJaffery/BBDC-Automation-Bot",
    featured: true,
  },
  {
    slug: "bloomqueue",
    name: "BloomQueue",
    imgSrc: "/projects/bloomqueue.jpg",
    category: "Full-Stack",
    role: "Founder-style SaaS build · May – Aug 2025",
    description:
      "An AI-powered idea validation platform: generate a landing page, collect a waitlist, then read the market before spending money.",
    about:
      "BloomQueue lets a founder test an idea before building it. It generates a landing page, collects waitlist sign-ups with real-time state sync, and adds AI tools for market estimation, idea scoring and risk analysis. Paid plans run on Stripe subscriptions.",
    features: [
      "AI-assisted landing page generation for business ideas",
      "Waitlist capture with real-time state synchronization",
      "Stripe subscription billing and recurring payments",
      "Analytics dashboards showing sign-up traction",
      "AI tools for market estimation, idea scoring and risk analysis",
    ],
    techStack: [t.react, t.javascript, t.tailwindcss, t.firebase, t.stripe],
    liveLink: "https://bloomqueue.com",
    githubLink: "https://github.com/MannanJaffery/AI-Powered-MVP-Site-Builder",
    featured: true,
  },
  {
    slug: "civicpulse",
    name: "CivicPulse",
    imgSrc: "/projects/civicpulse.jpg",
    category: "Full-Stack",
    role: "Personal project · Platform and DevOps",
    description:
      "AI-assisted municipal complaint intake and triage, built to run reliably: containers, probes, metrics and CI/CD.",
    about:
      "CivicPulse accepts citizen complaints, triages them with a pluggable provider (LLM, local model or rule-based fallback) and gives operators a dashboard. It is as much a DevOps exercise as a product: health and readiness probes, Prometheus metrics, rate limiting and immutable deploys.",
    features: [
      "Triage provider interface with Groq/Gemini, Ollama and rule-based fallback, so an LLM outage never blocks intake",
      "Explicit status state machine; invalid transitions return 409",
      "Redis caching and rate limiting, Prometheus metrics, liveness and readiness probes",
      "Docker Compose quickstart and Kubernetes manifests with autoscaling (HPA/VPA)",
      "GitHub Actions CI/CD with deploys pinned to a commit SHA, plus ADRs and a runbook",
    ],
    techStack: [t.python, t.fastapi, t.react, t.postgresql, t.redis, t.docker, t.kubernetes, t.githubactions, t.nginx],
    githubLink: "https://github.com/MannanJaffery/civicpulse-platform",
    featured: true,
  },
  {
    slug: "online-chess",
    name: "Online Chess",
    imgSrc: "/projects/online-chess.jpg",
    category: "Full-Stack",
    role: "Solo project · Real-time multiplayer",
    description:
      "A multiplayer chess platform with matchmaking, pass-and-play and a custom rules engine.",
    about:
      "A full chess game in React with Firebase for matchmaking and sync. Moves reach the other player with low latency, and a custom validation engine enforces the rules so illegal moves never reach the server state.",
    features: [
      "Online multiplayer and pass-and-play modes",
      "Custom move validation: check, checkmate, castling, en passant and stalemate",
      "Low-latency move sync and game state persistence on Firebase Realtime Database",
      "Backend state manager that rejects illegal moves",
    ],
    techStack: [t.react, t.javascript, t.firebase, t.tailwindcss],
    liveLink: "https://chessonline-ten.vercel.app",
    githubLink: "https://github.com/MannanJaffery/Online-Chess",
    featured: true,
  },
  {
    slug: "disaster-response-mis",
    name: "Disaster Response MIS",
    imgSrc: "/projects/disaster-response-mis.jpg",
    category: "Full-Stack",
    role: "Database systems project",
    description:
      "An AI-powered information system for high-volume emergency reporting, resource allocation and rescue coordination.",
    about:
      "A management information system built around the database: SQL Server schema with triggers, indexes and views, a FastAPI backend with JWT auth and role-based access, and a Next.js dashboard for emergencies, finance, analytics and audit trails.",
    features: [
      "Role-based access control with JWT authentication",
      "SQL Server schema with triggers, indexes and views for high-volume reports",
      "Dashboards for emergencies, resource allocation, finance and analytics",
      "Audit log of sensitive actions",
    ],
    techStack: [t.nextjs, t.typescript, t.python, t.fastapi, t.sqlserver],
    githubLink: "https://github.com/MannanJaffery/AI-Powered-Disaster-Response-MIS",
  },
  {
    slug: "halal-restaurant-finder",
    name: "Halal Restaurant Finder",
    imgSrc: "/projects/halal-restaurant-finder.jpg",
    category: "Full-Stack",
    role: "Trainee task · Frontend",
    description:
      "A map-based discovery app for halal restaurants across Finland, driven by a Google Sheets data source.",
    about:
      "A React and Vite app with a split map-and-list view. Restaurant data comes from a Google Sheet published as CSV, so the owner can update listings without touching code.",
    features: [
      "Interactive Leaflet map with custom pins and a floating detail popup",
      "Live search and cuisine filter chips",
      "Favourites and recently viewed, stored locally",
      "Detail pages with opening hours, location and a halal status badge",
      "Light and dark mode",
    ],
    techStack: [t.react, t.vite, t.tailwindcss, t.leaflet, t.framermotion],
    liveLink: "https://halal-restaurant-finder-rho.vercel.app",
    githubLink: "https://github.com/MannanJaffery/Halal-Restaurant-Finder",
    featured: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const getProject = (slug?: string) => projects.find((p) => p.slug === slug);
