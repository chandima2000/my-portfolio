import { WorkExperience } from "@/types";

export const workExperiences: WorkExperience[] = [
    {
<<<<<<< HEAD
        id: "clinicroom-ai",
        role: "AI Engineer",
        company: "ClinicRoom AI",
        location: "Remote/Canberra, Australia",
        period: "Sep 2026 - Present",
        previousRoles: [{ role: "Junior AI Engineer", period: "May 2026 - Aug 2026" }],
        links: [
            { label: "Scribe", href: "https://ai.clinicroom.com.au" },
            { label: "iOS app", href: "https://apps.apple.com/au/app/clinicroom-scribe/id6746026023" },
            { label: "Android app", href: "https://play.google.com/store/apps/details?id=com.clinicroomai.clinicroomaiscribe" },
        ],
        description: [
            "AI Engineering: Built a multi-stage LLM pipeline that turns medical notes and PDFs into two-host podcast episodes (summary, script, then text-to-speech), with figures extracted and described by a vision model.",
            "Prompt Management & Evaluation: Built versioned prompt templates with a dry-run preview that skips text-to-speech cost, and an LLM evaluation app for comparing models and prompts on real clinical cases.",
            "LLM Reliability: Fixed production LLM output failures by locking the JSON output schema in code and retrying malformed replies, and ran model trials comparing quality, length, latency and token use.",
            "Architecture Decisions: Designed the podcast service as a separate FastAPI microservice on the platform's JWT auth, chose encrypted HLS with HMAC-signed URL tokens so every browser and native player works, and chose isolated EC2 hosting over sharing the clinical API servers.",
            "DevOps & Cloud: Run production on AWS (EC2, EKS, RDS, S3) with Docker Compose and Kubernetes, moved secrets into AWS SSM Parameter Store with IAM roles, and own incident response from diagnosis to fix.",
            "Full-Stack & Mobile: Built Podcaster features in Next.js and React, and in the iOS (SwiftUI) and Android (Jetpack Compose, Media3) apps, with encrypted streaming, lock-screen controls and background playback. Ran iOS releases through TestFlight and App Store review.",
            "BMAD Methodology: Planned features as epics and user stories with acceptance criteria, keeping web, iOS and Android in step.",
        ],
        technologies: ["Python", "FastAPI", "Celery", "Redis", "MariaDB", "LiteLLM", "Gemini", "OpenAI", "Whisper", "ElevenLabs", "Next.js", "React", "TypeScript", "Spring Boot", "SwiftUI", "Jetpack Compose", "Docker", "Kubernetes", "AWS", "Streamlit", "BMAD"],
        projectIds: ["clinicroom-podcaster", "podcaster-secure-streaming", "podcaster-admin-console", "llm-reliability", "scribe-eval", "podcaster-mobile", "listening-analytics", "production-operations", "architecture-reviews"],
    },
    {
        id: "clinicroom-education",
        role: "Software Engineer",
        company: "ClinicRoom Education",
        location: "Remote/Canberra, Australia",
        period: "May 2026 - Present",
        note: "Part of ClinicRoom AI",
        links: [{ label: "ClinicRoom Education", href: "https://www.clinicroom.com.au" }],
        description: [
            "Platform Handover: Took over a GP exam-preparation platform from an outsourced vendor and removed their access across AWS, GitHub, Cloudflare and the domain registrars.",
            "Production Stability: Found why pages loaded only some of the time after the move to new servers (two load-balanced servers built different Next.js build IDs) and fixed it by pinning the build ID to the commit.",
            "Backend APIs: Added Spring Boot APIs for the course catalogue, entitlements and admin roles so Podcaster can build episodes from course content.",
            "Payments: Mapped Stripe billing across the Education and Scribe products and traced customer billing defects to their root cause.",
            "Documentation: Wrote architecture and onboarding docs for the Spring Boot backend and the Next.js frontend.",
        ],
        technologies: ["Java", "Spring Boot", "Next.js", "React", "MySQL", "MongoDB", "Hazelcast", "Stripe", "AWS", "Cloudflare", "Tomcat"],
        projectIds: ["education-handover", "education-production-stability", "education-podcaster-integration", "payments-architecture"],
    },
    {
=======
>>>>>>> 811ebcbd7d0af1eb690c57cffbf004d253a5cb22
        id: "bistec-internship",
        role: "Software Engineer Intern (AI)",
        company: "BISTEC Global Services",
        location: "Hybrid/Colombo, Sri Lanka",
<<<<<<< HEAD
        period: "Sep 2025 - Mar 2026",
=======
        period: "Sep 2025 - Feb 2026",
>>>>>>> 811ebcbd7d0af1eb690c57cffbf004d253a5cb22
        description: [
            "AI-Native Project Leadership: Led the Research and Development for multiple AI projects, focusing on transforming complex business requirements into functional, production-ready systems.",
            "BMAD Methodology Adoption: Adopted the BMAD (Breakthrough Method for Agile AI-Driven Development) methodology to streamline the AI development lifecycle, ensuring all solutions were maintainable and scalable.",
            "AI-Driven Development Workflow: Utilized advanced agentic tools, including Google Antigravity and Windsurf, to accelerate the development of high-precision AI applications.",
            "Automated Testing Excellence: Leveraged the Antigravity browser subagent to perform automated testing, ensuring the reliability and performance of web-based AI interfaces.",
            "End-to-End DevOps Practices: Managed the full deployment lifecycle by engineering automated pipelines in Azure DevOps to host applications on GCP using Terraform.",
            "Technical Community Engagement: Actively participated in CodeCrunch, the company’s internal technical challenge and innovation sessions.",
            "Communication & Leadership: Contributed to the professional growth of the team by attending and organizing weekly Toastmasters sessions to improve public speaking and leadership skills.",
            "Agile Proficiency: Successfully completed an intensive Agile workshop conducted by BISTEC, applying modern project management principles to daily stand-ups and sprint planning"
        ],
        technologies: ["React", "Next.js", "Node.js", "TypeScript", "Python", "Vector Databases", "GCP", "Azure & Azure DevOps", "Azure Foundry", "Relational Databases", "Terraform", "A2A protocol", "Google ADK", "Generative UI", "Antigravity", "Windsurf", "Agile Practices", "Gen-AI Projects", "AI-Driven Development", "AI-Driven Testing", "Research and Development"],
        projectIds: ["lumini-consulting", "agentic-expense"],
    },
];
