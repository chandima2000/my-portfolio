import { Project } from "@/types";

export const featuredProjects: Project[] = [
    {
<<<<<<< HEAD
        id: "clinicroom-podcaster",
        title: "Podcaster: AI Generation Pipeline",
        description: "Turns medical study notes, guideline PDFs and uploaded documents into two-host audio podcasts for doctors, on web, iOS and Android.",
        technologies: ["Python", "FastAPI", "Celery", "Redis", "MariaDB", "SQLAlchemy", "Alembic", "LiteLLM", "Gemini", "ElevenLabs", "PyMuPDF", "ffmpeg", "AWS S3", "pytest"],
        problem: "Clinical notes mix typed text, text PDFs, scanned PDFs and figures. Content was being lost silently: a text PDF next to a scan hid the scan, and figures inside text PDFs were never read, so episodes could miss key material.",
        solution: "Multi-stage LLM pipeline (summarise, plan, write sections, then text-to-speech) on Celery workers. Every PDF is stored per note, scanned pages and figures are extracted in order (up to 150 per note), logos and badges are skipped, and the rest are described by a vision model. Built test-first with pytest.",
        outcome: "Deployed to production. A real guideline note went from 0 to 55 of 55 figures read, at about 1.5 s per image with 4 in parallel. Summaries are cached on a content hash, so changed prompts or PDFs refresh them automatically."
    },
    {
        id: "podcaster-secure-streaming",
        title: "Podcaster: Secure Audio Streaming",
        description: "Download protection for generated podcasts that works in every browser and in the native iOS and Android players.",
        technologies: ["ffmpeg", "AES-128 HLS", "HMAC tokens", "FastAPI", "Redis", "hls.js", "Media3 ExoPlayer", "Next.js"],
        problem: "Doctors could save the full MP3 from the browser. Safari and native mobile players can't send auth headers, so header-based protection doesn't work for streaming.",
        solution: "The worker packages audio as AES-128 encrypted HLS with a key per podcast, and no master MP3 is kept. The API mints an HMAC token bound to podcast, user and expiry, and serves the playlist, segments and key only with it. Direct browser navigation is refused, and rate limits apply per playback session.",
        outcome: "Replaced the MP3 endpoint in production. The web player refreshes an expired token mid-stream and resumes at the same position. A CDN was deferred because at current scale it adds caching, not security."
    },
    {
        id: "podcaster-admin-console",
        title: "Podcaster: Admin Console",
        description: "Lets the company's doctor publish featured podcasts for every user, tune the AI prompts and review scripts, with no technical knowledge needed.",
        technologies: ["Next.js", "React", "TypeScript", "FastAPI", "Spring Boot", "JWT", "MariaDB", "Celery"],
        problem: "Featured episodes had to be curated by a non-technical doctor, from the course catalogue or uploaded files, without wasting expensive text-to-speech runs or breaking the AI output format.",
        solution: "Admin rights travel as a JWT claim issued by the Education backend, checked per privilege and written to an audit log. Prompts are immutable versions with validation, diffs and a dry-run preview that skips text-to-speech. Uploads (PDF, Word, HTML) are type-checked from their content, parsed XXE-safe, and never fetch remote images.",
        outcome: "Live in production. Admin jobs run on their own Celery queue, scripts are reviewed before voicing, admin prompts affect featured podcasts only, and edits survive an expired session through silent token refresh and a local draft."
    },
    {
        id: "llm-reliability",
        title: "LLM Reliability & Model Trials",
        description: "Making long-form LLM generation dependable in production: structured output, retries, grounding and model choice.",
        technologies: ["LiteLLM", "Gemini", "Python", "asyncio", "pytest", "Structured output"],
        problem: "Long podcasts failed when a custom prompt changed the JSON shape. Newer reasoning models spent most of their token budget thinking and returned empty replies. The doctor flagged script lines that looked like outside knowledge.",
        solution: "Locked the JSON schema and speaker names in code and retried malformed replies. For the model move, set reasoning effort per call, raised token caps, retried empty or cut-off replies, and wrote sections in parallel (up to 4) while keeping their order. Traced the flagged lines back to stale source summaries, not model invention.",
        outcome: "The 50-minute podcast that failed in production now generates successfully. On staging, a 30-minute podcast on the new model finished in 2.6 minutes, with thinking cut from about 30k to 2-4k tokens per section."
    },
    {
        id: "scribe-eval",
        title: "Scribe Eval",
        description: "Internal LLM evaluation app for comparing models and prompt versions side by side on real clinical cases.",
        technologies: ["Python", "Streamlit", "OpenAI API", "MySQL", "Nginx", "systemd", "Let's Encrypt", "AWS SSM"],
        problem: "Doctors found AI-generated notes too long, and there was no safe way to test other models or prompts on real cases without touching production.",
        solution: "Copied the production generation code and prompts byte for byte into a separate app, with model, prompt and settings as inputs. Kept it in its own repo so experiments never trigger a production deploy.",
        outcome: "The doctor compares outputs across 6 AI features (notes, letters, care plans and more), each labelled with its model and prompt. Deployed behind Nginx with Let's Encrypt and systemd."
    },
    {
        id: "podcaster-mobile",
        title: "Podcaster in the iOS & Android Apps",
        description: "Brought Podcaster into the native Scribe apps: browse notes, create podcasts and listen with full background playback.",
        technologies: ["Swift", "SwiftUI", "Kotlin", "Jetpack Compose", "Media3 ExoPlayer", "MediaSession", "Universal Links", "App Links", "TestFlight"],
        problem: "The apps were Scribe-only. Podcaster needed encrypted streaming, lock-screen controls and playback that survives screen lock, phone calls and token expiry, matching the web app on both platforms.",
        solution: "Planned Android as 5 epics and 28 stories with acceptance criteria that mirror iOS. Built HLS playback on Media3 with a media session service, lock-screen skip controls, resume position, token-refusal recovery and listening heartbeats. Added shared episode links that open in the app on both platforms.",
        outcome: "iOS 2.0.0 with Podcaster is live on the App Store, released through TestFlight and App Review. A shared link opening an episode in the app was verified on TestFlight."
    },
    {
        id: "listening-analytics",
        title: "Listening Analytics & Daily Reports",
        description: "Server-side listening data and a daily Slack report so leadership can judge whether Podcaster is working.",
        technologies: ["MariaDB", "Alembic", "FastAPI", "Python", "matplotlib", "Kubernetes CronJob", "Slack API"],
        problem: "No listening data existed, so listening history couldn't be recovered, and deleted podcasts left no record. Leadership had no daily view of usage or of free and paid listening.",
        solution: "Designed and built a heartbeat table, idempotent on session and sequence, that credits active playback time on the server for featured and personal podcasts, plus a deletion record. Extended the Python usage reporter with a Podcaster report that runs as a Kubernetes CronJob at midnight Sydney time.",
        outcome: "One chart posts to Slack every day, split by free and paid users, with no private podcast titles. The review also found that deleting a podcast mid-generation refunded the quota while text-to-speech still ran and was paid for."
    },
    {
        id: "production-operations",
        title: "Production Operations & Incident Response",
        description: "Hosting, secrets and incident response for Scribe and Podcaster on AWS.",
        technologies: ["AWS EC2", "EKS", "RDS", "ElastiCache", "SSM Parameter Store", "IAM", "Docker Compose", "Kubernetes", "pm2", "Celery"],
        problem: "Podcaster needed production hosting without risking the clinical API, staging secrets sat in config files, and three incidents hit production: jobs stuck in Queued, AI note generation down, and a web server in a silent crash loop.",
        solution: "Chose two dedicated EC2 instances behind the existing load balancer, about $80 a month cheaper than a new one, after assessing EKS and Fargate. Moved staging secrets to SSM Parameter Store with an IAM role, injected at startup. Diagnosed each incident from evidence before restarting anything: Redis client lists, API error codes and process logs.",
        outcome: "Stuck queues fixed with TCP keepalive and broker health checks. AI notes restored with a company-owned service-account key and a rollout change for a CPU-full node. A crash loop of 3.27 million restarts traced to a deploy step that skipped dependency install, and the deploy guide fixed."
    },
    {
        id: "architecture-reviews",
        title: "Architecture Reviews & System Design",
        description: "Code-verified design documents the team uses to plan changes safely.",
        technologies: ["System Design", "Sequence diagrams", "MariaDB", "AWS", "Technical writing"],
        problem: "The platform spans 10 codebases and two AWS accounts, and the existing docs were out of date or contradicted the code.",
        solution: "Wrote an interactive system design document for Podcaster (16 sections, 13 diagrams, 56 API endpoints), a database architecture review, a concurrency and idempotency review, and onboarding docs for each codebase. Started an AWS infrastructure map and cost review across both accounts.",
        outcome: "Each document is checked against the code or read-only cloud queries, ranks its risks with a fix order, and records decisions with their reasoning."
    },
    {
        id: "education-handover",
        title: "Vendor Handover & Access Revocation",
        description: "Took full ownership of the exam-prep platform from the outsourced vendor that built and ran it.",
        technologies: ["AWS IAM", "CloudTrail", "Cloudflare", "GitHub", "Domain registrars", "Secret scanning"],
        problem: "The vendor's access spanned the cloud account, DNS, domains, code and third-party services. Their own checklist covered user accounts only, not machine credentials, shared secrets or MFA devices.",
        solution: "Ran an ordered revocation runbook of 141 checks: people's sign-ins first, then tokens, API keys and secrets. Audited every IAM role trust policy and CloudTrail for leftover access, rotated the Cloudflare tokens and secured the domain registrars.",
        outcome: "No vendor staff can sign in to any company system. Every company repository was scanned for committed secrets."
    },
    {
        id: "education-production-stability",
        title: "Production Move & Load Balancer Debugging",
        description: "Found why the exam-prep site loaded only some of the time after moving to new production servers.",
        technologies: ["Next.js", "AWS Load Balancer", "Cloudflare", "Tomcat", "curl"],
        problem: "After the move, pages loaded only sometimes. It looked like slowness, but both servers were up.",
        solution: "Sent repeated uncached requests and read the build ID from each page. The IDs alternated: each server built the site itself, Next.js gave each build a random ID, and the load balancer had no stickiness, so pages asked the other server for files it didn't have.",
        outcome: "Pinned the build ID to the commit SHA in the build config and added a build ID match check to the two-server deploy runbook."
    },
    {
        id: "education-podcaster-integration",
        title: "Course Content APIs for Podcaster",
        description: "Connected the Spring Boot exam-prep backend to Podcaster so podcasts can be built from course notes.",
        technologies: ["Java", "Spring Boot", "JWT", "MySQL", "Redis", "FastAPI"],
        problem: "Podcaster needed the course catalogue, each user's entitlements and admin rights from a separate Spring Boot platform, without exposing paid notes to users who hadn't bought them.",
        solution: "Added admin catalogue and eligible-chapter endpoints to the Spring Boot backend and an admin privilege claim to the JWT it signs. Podcaster checks entitlements per user with a 5-minute Redis cache, reads only active notes and PDFs, and captures note PDFs while the user's token is still valid.",
        outcome: "Users build podcasts only from notes they're entitled to, featured podcasts stay free for everyone, and notes switched off in Education no longer reach new podcasts."
    },
    {
        id: "payments-architecture",
        title: "Payments & Subscriptions Investigation",
        description: "End-to-end map of how Scribe and Education take payments and grant access.",
        technologies: ["Stripe", "Stripe Checkout", "PaymentIntents", "Webhooks", "Spring Boot", "MySQL"],
        problem: "Customers reported paying without access and plans ending unexpectedly. Two products used Stripe in different ways and shared one entitlement database, and nobody had the full picture.",
        solution: "Traced every payment flow through the code: Scribe uses Stripe Checkout subscriptions confirmed by webhooks, while Education creates PaymentIntents and charges renewals from its own scheduler. Documented each flow with sequence diagrams.",
        outcome: "A ranked fix list with an operator checklist, root causes for real customer cases, and restored access for an affected customer while the code fix is planned."
    },
    {
=======
>>>>>>> 811ebcbd7d0af1eb690c57cffbf004d253a5cb22
        id: "lumini-consulting",
        title: "Lumini Consulting",
        description: "Commercial Due Diligence AI Tool focused on providing verifiable, citeable insights from unstructured interview transcripts.",
        technologies: ["Next.js", "FastAPI", "Python", "pgVector", "LangChain", "Azure OpenAI models", "LangExtract", "Docling", "Terraform", "GCP", "Azure DevOps"],
        problem: "Standard RAG architectures fail in due diligence because fixed-size chunking loses speaker relationships and context in messy transcripts.",
        solution: "Adopted BMAD methodology for R&D. Rejected traditional chunking for context-aware dialogue grouping using LangExtract and Docling.",
        outcome: "Architected a custom Hybrid Search (Dense + BM25) fused via Reciprocal Rank Fusion (RRF), outperforming standalone models."
    },
    {
        id: "agentic-expense",
        title: "Agentic Expense Orchestration",
        description: "Autonomous expense management system leveraging multi-agent orchestration for high-accuracy financial tracking.",
        technologies: ["Lit Web", "Python", "FastAPI", "Google ADK", "A2A Protocol", "A2UI", "Gemini models"],
        problem: "Manual invoice processing is inefficient; high accuracy usually leads to prohibitive API costs and latency with standard LLM calls.",
        solution: "Applied BMAD to design a multi-agent architecture (SRP). Scalable vision-based OCR pipeline via Google ADK and A2A protocol.",
        outcome: "Implemented confidence-triggered human-in-the-loop with Generative UI (Lit) and a 24h TTL PostgreSQL caching strategy."
    },
];
