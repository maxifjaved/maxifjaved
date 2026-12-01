// One entry per need a client searches for. Each renders /services/<slug> and
// a card on /hire. Every claim traces to a project page or to a rated Upwork
// contract (../data/upwork.ts); add nothing that does not.

export interface Service {
  slug: string;
  name: string;
  heading: string;
  emphasis: string;
  metaTitle: string;
  description: string;
  keywords: string;
  lead: string;
  signs: string[];
  steps: { title: string; body: string }[];
  proof: { project: string; label: string; body: string }[];
  contracts: string[];
  reviews: string[];
  faqs: { question: string; answer: string }[];
}

export const services: Service[] = [
  {
    slug: "codebase-rescue",
    name: "Rescue an app that breaks in production",
    heading: "Rescue for apps that break in production —",
    emphasis: "AI-built, inherited, or half-finished.",
    metaTitle: "Codebase Rescue: Fix an AI-Built or Inherited App | Asif Javed",
    description:
      "Senior engineer who takes over an AI-built, inherited, or half-finished app and makes it hold in production: audit, fixes, tests, rollback deploys. $45/hour.",
    keywords:
      "codebase rescue, fix AI generated app, vibe coded app breaks in production, take over existing codebase, software project rescue, hire developer to fix app, React Node rescue developer",
    lead: "The app was generated with an AI coding tool, handed over by a developer who left, or shipped in a hurry. It works in the demo and fails with real users. I take it over, find what is actually wrong, and make it hold — one senior engineer across backend, frontend, database, and deployment.",
    signs: [
      "It was built with an AI coding tool, and nobody on the team can explain how it works.",
      "Every fix breaks something else, and there are no tests and no staging environment.",
      "The previous developer left, and the deploy process went with them.",
      "It runs for ten users and falls over at a hundred.",
    ],
    steps: [
      {
        title: "Read before touching",
        body: "I read the code, the database, and the production setup, then give you a written list: what is broken, what is risky, and what is fine, ordered by what costs you users.",
      },
      {
        title: "Stop the failures",
        body: "Fix the errors users hit, add error handling where data can be lost, and put the app on a scripted deploy that can roll back when a release goes wrong.",
      },
      {
        title: "Make it maintainable",
        body: "Tests around the paths that matter, a staging environment, and written setup notes — so the next change does not depend on me.",
      },
    ],
    proof: [
      {
        project: "crystalball-pro",
        label: "Crystal Ball",
        body: "Started as the frontend developer, built the second-version frontend, and was promoted to lead developer over backend, frontend, and DevOps.",
      },
      {
        project: "managemyled",
        label: "ManageMyLED",
        body: "The 2022–2024 rebuild of a device-management product onto Next.js, Prisma, and Socket.IO: I built the web portal solo, 29 API routes.",
      },
      {
        project: "mobtools-ai-platform",
        label: "MobTools.ai",
        body: "Scripted releases across three environments that swap atomically and roll back on a failed health check, with daily backups kept 30 days.",
      },
      {
        project: "contribute-cloud",
        label: "Contribute Cloud",
        body: "Kept one production platform running and growing, solo, for about seven years.",
      },
    ],
    contracts: [
      "Six bug-fixing contracts titled “MERN fullstack developer for bug fixing”, Feb – Aug 2020, each rated 5.0",
      "“Fixes to React Native Mobile App (React+node+mongodb)”, 2020, rated 5.0",
      "“Finalize Javascript Code”, 2020, rated 5.0",
    ],
    reviews: ["node", "more-work", "mobile", "early"],
    faqs: [
      {
        question:
          "Can you fix an app built with Cursor, Lovable, Bolt, or another AI tool?",
        answer:
          "Yes, when it is on a stack I work in: React or Next.js, Node.js, Python and FastAPI, PostgreSQL, MongoDB or MySQL. The tool does not matter; what it leaves behind is ordinary code, and it gets the same treatment — read it, find the real failures, fix them, and add the tests and deploy process the tool never wrote.",
      },
      {
        question: "Do you repair the code or rewrite it?",
        answer:
          "Repair first. A rewrite throws away the parts that work, so I rewrite only the pieces where repair would cost more. You get that judgement in writing, per part of the app, before the work starts.",
      },
      {
        question: "What does a rescue cost?",
        answer:
          "Work is billed at $45/hour, or as a fixed quote once the read-through shows the size of the job. You can hire me directly or through Upwork.",
      },
      {
        question: "Will you keep maintaining it afterwards?",
        answer:
          "Yes. I offer ongoing maintenance and support, and long engagements are normal for me: I maintained one production platform solo for about seven years.",
      },
    ],
  },
  {
    slug: "webrtc-developer",
    name: "WebRTC and real-time systems",
    heading: "WebRTC developer for hire —",
    emphasis: "casting, live video, and real-time classrooms.",
    metaTitle:
      "Hire a WebRTC Developer: Casting, Live Video | Asif Javed",
    description:
      "WebRTC developer with casting and live-video platforms in production for schools: OpenVidu, mediasoup, Jitsi, Agora, Socket.io, end to end. $45/hour.",
    keywords:
      "hire WebRTC developer, WebRTC consultant, OpenVidu developer, mediasoup developer, Jitsi developer, screen casting developer, real-time collaboration developer, Socket.io expert",
    lead: "I have spent most of a decade on browser-based casting, live video, and collaboration, built and run in production for schools. I build the media layer, the signaling, the app around it, and the servers it runs on.",
    signs: [
      "You need screen sharing, live video, or casting inside a product that already exists.",
      "Your media server is installed but calls drop, or it only works on the local network.",
      "You are choosing between OpenVidu, mediasoup, Jitsi, and a hosted service such as Agora.",
      "You need it to work in a plain browser, with nothing for the user to install.",
    ],
    steps: [
      {
        title: "Pick the right media stack",
        body: "A self-hosted server (OpenVidu, mediasoup, Jitsi) or a hosted one (Agora), chosen for your numbers, budget, and network — I have shipped work on all four.",
      },
      {
        title: "Build the whole path",
        body: "Session and token backend, the browser clients on both ends, the real-time layer for chat, whiteboards, and control messages, and the media server deployment.",
      },
      {
        title: "Run it",
        body: "Deployment on your cloud, monitoring, and maintenance after launch. The systems below stayed in production for years.",
      },
    ],
    proof: [
      {
        project: "contribute-cloud",
        label: "Contribute Cloud",
        body: "Zero-install classroom platform: OpenVidu casting with a multi-cast grid of student streams, plus Socket.io whiteboard, slide, and chat sync. Built and maintained solo, about seven years.",
      },
      {
        project: "justcastit",
        label: "JustCastIt",
        body: "Browser-to-display screen casting paired with a six-digit code or a QR code, several casters per session, working over the internet and not only the local network.",
      },
      {
        project: "managemyled",
        label: "ManageMyLED",
        body: "Live remote control of interactive displays: an administrator sees and operates a panel's screen from the browser, over Agora and OpenVidu streaming.",
      },
      {
        project: "touchit-air",
        label: "TouchIT Air",
        body: "Android AirPlay receiver with hardware H.264 decoding, so a display takes screen mirroring with no extra hardware.",
      },
    ],
    contracts: [
      "“MERN stack developer with WebRTC experience”, Dec 2020 – Jul 2023, 177 hours, rated 5.0",
      "“mediasoup server assistance”, Nov 2023 – Jun 2024",
      "“Mediasoup install linux”, 2022, rated 5.0",
      "“Refine a current Jitsi Installation”, 2020, rated 5.0",
    ],
    reviews: ["jitsi", "partner"],
    faqs: [
      {
        question: "Which WebRTC media servers have you worked with?",
        answer:
          "OpenVidu in two production platforms (Contribute Cloud and JustCastIt), Agora alongside OpenVidu for remote control in ManageMyLED, and mediasoup and Jitsi on client contracts through Upwork.",
      },
      {
        question: "Can you add screen sharing or video to an existing app?",
        answer:
          "Yes. JustCastIt is exactly that shape: a session and token service on Node.js, a caster page, and a receiver page, with pairing by a short code or QR code. The same pieces fit into an existing product.",
      },
      {
        question: "Do you deploy and maintain the media server too?",
        answer:
          "Yes. I deployed and maintained the OpenVidu server and Node.js backend behind JustCastIt on a DigitalOcean Linux server, so casting works over the internet and not only inside one network.",
      },
      {
        question: "What does it cost?",
        answer:
          "$45/hour, or a fixed quote for a defined piece of work. You can hire me directly or through Upwork.",
      },
    ],
  },
  {
    slug: "ai-integration-developer",
    name: "AI integration and platforms",
    heading: "AI integration developer —",
    emphasis: "LLM features built as production systems, not demos.",
    metaTitle:
      "AI Integration Developer: LLM Features in Production | Asif Javed",
    description:
      "AI integration developer who builds LLM features as production systems: multi-provider clients, cost tracking, SSO, and deploys that roll back. $45/hour.",
    keywords:
      "hire AI integration developer, LLM integration developer, AI platform engineer, OpenAI integration developer, multi-LLM developer, FastAPI developer, add AI to existing product",
    lead: "Calling a model is the easy part. The work is everything around it: one interface over several providers, knowing what each run costs, logins and roles, and a deploy you can trust. I build that whole system — backend, frontend, database, and infrastructure.",
    signs: [
      "You have an AI prototype and need it to become a product people log in to.",
      "You want an AI feature inside a product that already has users.",
      "You call one model provider today and need to compare or switch between several.",
      "Nobody can say what your AI features cost per run.",
    ],
    steps: [
      {
        title: "One interface over the providers",
        body: "A single client for OpenAI, Gemini, Claude, and Perplexity, so the product does not care which model answers and you can change your mind later.",
      },
      {
        title: "Cost and output you can measure",
        body: "Token-level cost tracking per provider, so every run carries a dollar figure, and structured output the rest of the system can rely on.",
      },
      {
        title: "The platform around it",
        body: "Authentication, single sign-on, role-based access, batch jobs, and scripted deploys with rollback — the parts that turn a demo into a service.",
      },
    ],
    proof: [
      {
        project: "mobtools-ai-platform",
        label: "MobTools.ai platform",
        body: "Six independently deployable services across three environments: a FastAPI auth service, handoff-token single sign-on, an Auth SDK in Python and TypeScript, and five-tier access control. Built as the main developer on the team.",
      },
      {
        project: "mobtools-aeo",
        label: "AEO Analytics",
        body: "One normalized client over four model providers, batch runs across many brands, and per-provider token-level cost tracking on every run.",
      },
      {
        project: "contribute-cloud",
        label: "Contribute Cloud",
        body: "Added AI lesson creation to a platform already in classrooms: an OpenAI endpoint that turns a topic into titled slides.",
      },
      {
        project: "crystalball-pro",
        label: "Crystal Ball",
        body: "Implemented the AI insights feature of a marketing-analytics product, as lead developer.",
      },
    ],
    contracts: [],
    reviews: ["partner", "vision"],
    faqs: [
      {
        question: "Which model providers do you work with?",
        answer:
          "OpenAI, Google Gemini, Anthropic Claude, and Perplexity. In AEO Analytics all four sit behind one normalized client, so the product code never deals with a provider directly.",
      },
      {
        question: "Can you add AI to a product that already has users?",
        answer:
          "Yes. Contribute Cloud was a classroom platform with years in production when I added AI lesson creation to it, as one more endpoint in the existing API.",
      },
      {
        question: "How do you keep LLM costs under control?",
        answer:
          "By measuring them. In AEO Analytics every analysis run records token-level cost per provider, which makes the trade-off between price and quality across models a number you can read.",
      },
      {
        question: "What does it cost?",
        answer:
          "$45/hour, or a fixed quote for a defined piece of work. You can hire me directly or through Upwork.",
      },
    ],
  },
];
