// The Experience section's copy. Facts come from the career toolkit's master profile.
export const EXPERIENCE = {
    intro: 'At DexaMinds, I work in a fast-paced environment. I started 2 greenfield Go microservices for SpotMyJob, a job search product, and I build features in its search service and React app.',
    role: {
        title: 'Software Engineer',
        company: 'DexaMinds',
        companyUrl: 'https://dexaminds.com/',
        location: 'Hyderabad, India',
        start: '2025-09',
        startLabel: 'Sep 2025',
        endLabel: 'Present',
    },
    highlights: [
        'Started and own the 2 Go microservices behind SpotMyJob\'s job-data pipeline (source discovery and job processing) that feed its job-search service. Showed from CloudWatch metrics that a transform stage was waiting on database round trips, not CPU, and raised its concurrency for 64% more throughput on the same infrastructure.',
        'Before writing any code, researched where SpotMyJob could get jobs and with what rights; that research set its sourcing path. Later cut a job-board integration\'s requests by 88% by proving that its list endpoint already returned the data being fetched job by job.',
        'Shipped onboarding that asks job seekers only for what their match score still needs, along with search filters, keyword search with suggestions, and a location picker, in React and TypeScript.',
        'Built two Go services for a client\'s healthcare platform, document ingestion and clinical extraction on AWS Step Functions (April to June 2026), with Gemini, Vertex AI, Azure OpenAI, and Amazon Bedrock adapters behind a validation gate that flagged uncertain documents for human review; in development, a multipage lab report went from a malware-cleared file to a structured result in 62 seconds.',
        'Set up Claude Code in both Go repositories so that it cannot commit until quick checks pass and must ask before changing cloud resources. AI output is checked against tests, benchmarks, and labeled examples.',
    ],
    earlier: 'Software Engineer Intern, Jun to Sep 2025. Built a Python prototype that turns brand-analysis data into PDF reports with 3 generated charts, developed 4 page types for the company website in Next.js, and automated a daily build that combines 25 engineering documents from 3 repositories into one site.',
};

export const EDUCATION = 'B.Tech in Computer Science, GITAM University, 2025. CGPA 8.2/10.';
