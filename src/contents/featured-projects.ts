import { Project } from "@/types";

export const featuredProjects: Project[] = [
    {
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
