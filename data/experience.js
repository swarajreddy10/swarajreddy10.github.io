// The Experience section's copy. Facts come from the career toolkit's master profile.
// Companies are listed newest first, and each company's roles newest first, so a new job or a
// promotion is a data change only: add a company at the top, or a role at the top of its company.
export const EXPERIENCE = {
    intro: 'At DexaMinds, I work in a fast-paced environment. I own 2 microservices in the job-data pipeline of SpotMyJob, a job-search platform, and contribute to its search service and React app.',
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
                        'Started and own end to end the 2 greenfield Go microservices that find and process SpotMyJob\'s jobs. Before any code existed, researched where to get jobs and with what rights, and wrote the proposal the sourcing service implemented.',
                        'Increased job-processing throughput by 64% with no new infrastructure. CloudWatch showed the work waiting on the database, not CPU. Sized Go worker concurrency to measured database capacity, with a test that keeps the connection pool large enough.',
                        'Shrank the semantic search index by 66% so it fits in database memory. It was about 2.5 times the cache, so ingestion waited on disk reads. Storing vectors at half precision fixed that, with search quality held (recall 98.2% versus 98.3%).',
                        'Cut a job-board integration\'s API requests by 88% by testing its vendor\'s documentation instead of trusting it. The list request already returned the fields documented only per job, so per-job calls became an automatic fallback.',
                        'Made every eligible job reachable in matching, and cut median latency from 728 to 68 milliseconds in a QA-data benchmark. The old design ranked a capped pool that left most jobs unseen; one SQL match score replaced it.',
                        'Simplified onboarding with designers and QA engineers around one rule, shared by the React app and REST API, that asks only what job matching needs. Returning seekers answer only new questions instead of redoing the flow.',
                        'Built 2 Go microservices on AWS for a healthcare platform (Apr to Jun 2026). They turned a scanned multipage lab report into structured data in 62 seconds in development runs. One validation check let any of 4 LLM platforms run extraction and sent uncertain results to human-in-the-loop (HITL) review.',
                    ],
                },
                {
                    title: 'Software Engineer Intern',
                    start: '2025-06',
                    startLabel: 'Jun 2025',
                    endLabel: 'Sep 2025',
                    highlights: [
                        'Built and launched the DexaMinds website\'s support chatbot on Botpress, with its knowledge base and workflows. It routes visitor requests and job applications, with resumes, to the right team\'s inbox through a secured email API on Azure Communication Services.',
                        'Prototyped automated brand-analysis PDF reports in Python, which became the starting point for the team\'s Node.js report API.',
                        'Wrote most of the engineering documentation across 3 repositories and automated a daily GitHub Actions build that combines its 25 documents into one site.',
                    ],
                },
            ],
        },
    ],
};
