// The case studies' copy. Facts come from the career toolkit's master profile and STAR bank.
export const workData = [
    {
        title: 'SpotMyJob',
        featured: true,
        tagline: 'Job Intelligence & Matching Platform',
        description: 'Backend / Full Stack / Data',
        tech: ['Go', 'PostgreSQL', 'AWS', 'React', 'TypeScript', 'pgvector', 'Terraform'],
        impact: 'Started and own the two Go microservices of a three-stage job-data pipeline (discovery, processing, search), each with its own database and versioned contracts, and contributed core search, matching, and React features to the job-search service.',
        stats: [
            { value: '64%', label: 'higher throughput, no new infrastructure' },
            { value: '17x', label: 'faster vector ingestion, 98.2% recall kept' },
            { value: '88%', label: 'fewer requests per job-board sweep' },
        ],
        highlights: [
            'Showed from CloudWatch metrics that a slow stage was waiting on database round trips, not CPU, and raised its worker concurrency for 64% more throughput on the same infrastructure.',
            'Moved the vector index to half precision, then dropped the full-precision index every write still maintained: feed ingestion became 17x faster on QA, from about 238 to 13.7 seconds per page.',
            'Measured that a job-board API\'s list endpoint returns data its vendor documents only per item, compared the two field by field, and dropped the per-item calls: 88% fewer requests per sweep, with the per-item path kept as an automatic fallback.',
        ],
        details: [
            'Revalidated every board with its stored ETag, so 83% to 88% of board reads, depending on the job-board family, came back 304 Not Modified over two weeks of QA runs.',
            'Cut reads about 40% on a job-board family that issues no ETags by reading every board that serves a job each run and rotating the empty ones every two days, which also removed a third-party feed dependency.',
            'The half-precision HNSW expression index fit in memory where the full-precision one did not, at 98.2% recall@10 versus 98.3%.',
            'Loaded postal-reference data in 2 min 34 s with PostgreSQL COPY and set-based deduplication, versus 30.2 min projected for batched ORM inserts.',
            'Rewrote the feed cleanup as a hash anti-join after measuring a latent 175-second generic-plan path; it ran in 162 ms under the same forced plan.',
            'Shipped React features with their Fastify APIs: "Did you mean" search that never auto-applies, draft-then-apply filters, and onboarding gated on the answers a match needs.',
            'Hardened the discovery service\'s outbound fetching against SSRF and DNS rebinding, including NAT64 addresses, and pinned the Go services\' GitHub Actions references to commit SHAs with a CI guard.',
        ],
    },
    {
        title: 'Clinical Document AI',
        tagline: 'Client Project, Healthcare Document Intelligence',
        description: 'Backend / Healthcare AI',
        tech: ['Go', 'Step Functions', 'Gemini', 'Vertex AI', 'Azure OpenAI', 'Amazon Bedrock', 'PostgreSQL', 'Terraform'],
        impact: 'April to June 2026: for a client\'s healthcare platform, built the document-ingestion service and a clinical document intelligence service, which scanned and validated healthcare files, extracted structured fields with recorded model provenance, and flagged uncertain documents for human review, validated in a development environment.',
        metrics: ['62s Clean File to Result', '10.6s p50 Extraction', '0.2s Service Handoff'],
        highlights: [
            'Built Gemini API, Vertex AI, Azure OpenAI, and Amazon Bedrock adapters behind one provider-neutral extraction gate that checked structure, schema, and a confidence bar before accepting a document.',
            'Traced a silent handoff failure between the two services to a queue encryption mismatch, fixed it, and proved the fix with a replay and a fresh canary upload.',
        ],
        details: [
            'Before the first Go commit, compared LLM providers on the same documents, replaced an OCR-then-LLM design with a single extraction call, and chose the AWS event, workflow, and runtime design against official documentation.',
            'Direct-to-S3 uploads, malware-scanned in quarantine and promoted only when clean.',
            'Orchestrated extraction as a Step Functions workflow over page chunks: a multipage lab report went from a malware-cleared file to a structured result in 62 s with a 0.2 s handoff between services, and the extraction workflow\'s p50 was 10.6 s over nine development runs.',
            'Kept both services independently deployable through versioned events, idempotent requests, an event outbox in the extraction service, SQS dead-letter queues, and stale-job reconcilers.',
        ],
    },
    {
        title: 'ResumeCanvas',
        tagline: 'AI Resume Builder',
        description: 'AI / Full Stack',
        link: 'https://resumecanvas.vercel.app/',
        github: 'https://github.com/swarajreddy10/Resume_Canvas',
        tech: ['Next.js 16', 'TypeScript', 'MongoDB', 'Groq AI', 'Puppeteer'],
        impact: 'Built a full-stack AI resume builder on my own: Next.js 16 and TypeScript on MongoDB, Auth.js with Google OAuth and JWT sessions, 28 API route handlers, and GPT-OSS 120B on Groq for resume review, ATS optimization, keyword analysis, cover letters, and bullet writing.',
        metrics: ['25 of 50,000 Docs Read', '1 ms vs 30 ms p50', '450+ Automated Tests'],
        highlights: [
            'Indexed the dashboard\'s resume list on owner and last update: on 50,000 synthetic resumes it reads only the user\'s 25 at about 1 ms p50 against 30 ms for a full scan, so the list cache that served stale data after edits was removed.',
            'Traced build failures that came and went to a Next.js font-loader bug with Google\'s extensionless font links, reproduced them on demand with mocked font responses, and fixed them with the upgrade that carries the fix.',
            'Found the AI features failing silently after Groq retired their model, moved them to GPT-OSS 120B with errors shown instead of canned answers, and chose JSON mode after strict schemas failed 2 of 24 live calls.',
        ],
        details: [
            'Every AI route requires sign-in, strips markup and script patterns from its input, and is limited to 50 requests an hour per user.',
            'CI runs type-check, lint, a production build, and 450+ automated tests on every change: unit tests, integration tests against MongoDB, and Playwright end-to-end tests.',
            'Replaced copy-pasted template markup with shared components under snapshot tests recorded first, taking SonarCloud\'s duplicated new code from 5.07% to 0%.',
            'Shipped 5 templates with live preview, Puppeteer PDF export, Zod-validated forms, and public sharing through custom slugs.',
        ],
    },
];
