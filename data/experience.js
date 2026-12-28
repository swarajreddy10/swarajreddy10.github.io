// The Experience section's copy. Facts come from the career toolkit's master profile.
// Companies are listed newest first, and each company's roles newest first, so a new job or a
// promotion is a data change only: add a company at the top, or a role at the top of its company.
export const EXPERIENCE = {
    intro: 'At DexaMinds, I work in a fast-paced environment. I own 2 of the microservices in SpotMyJob\'s job-data pipeline and build parts of its search service and React app.',
    companies: [
        {
            name: 'DexaMinds',
            url: 'https://dexaminds.com/',
            location: 'Hyderabad, India',
            roles: [
                {
                    title: 'Software Engineer',
                    start: '2025-09',
                    startLabel: 'Sep 2025',
                    endLabel: 'Present',
                    highlights: [
                        'Started and own the 2 greenfield Go microservices behind SpotMyJob\'s job-data pipeline (source discovery and job processing) that feed its job-search service. Showed from CloudWatch metrics that a transform stage was waiting on database round trips, not CPU, and raised its concurrency for 64% more throughput on the same infrastructure.',
                        'Before writing any code, researched where SpotMyJob could get jobs and with what rights; that research set its sourcing path. Later cut a job-board integration\'s requests by 88% by proving that its list endpoint already returned the data being fetched job by job.',
                        'Shipped onboarding that asks job seekers only for what their match score still needs, along with search filters, keyword search with suggestions, and a location picker, in React and TypeScript.',
                        'Built 2 Go microservices for a DexaMinds client\'s healthcare platform (April to June 2026) that turn lab reports into structured data on AWS Step Functions. Interchangeable LLM providers sit behind one validation gate that sends uncertain results to human review. In development, a multipage lab report went from a scanned file to a structured result in 62 seconds.',
                        'Set up Claude Code in both Go repositories so that it cannot commit until quick checks pass and must ask before changing cloud resources. AI output is checked against tests, benchmarks, and labeled examples.',
                    ],
                },
                {
                    title: 'Software Engineer Intern',
                    start: '2025-06',
                    startLabel: 'Jun 2025',
                    endLabel: 'Sep 2025',
                    highlights: [
                        'Built and launched the DexaMinds website\'s support chatbot on Botpress, with its knowledge base and workflows. It routes visitor requests and job applications, with resumes, to the right team\'s inbox through a secured email API on Azure Communication Services.',
                        'Prototyped automated brand-analysis PDF reports in Python, with 3 generated charts; the prototype became the starting point for the team\'s Node.js report API.',
                        'Wrote most of the engineering documentation across 3 repositories and automated a daily GitHub Actions build that combines its 25 documents into one site.',
                    ],
                },
            ],
        },
    ],
};

export const EDUCATION = 'B.Tech in Computer Science, GITAM University, 2025. CGPA 8.2/10.';
