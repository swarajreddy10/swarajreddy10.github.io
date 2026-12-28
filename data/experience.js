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
                        'Wrote the job-sourcing proposal SpotMyJob now follows, covering where to get jobs and with what rights, before any code existed. Then started and own the 2 greenfield Go microservices that find and process its jobs.',
                        'Increased job-processing throughput by 64% on the same infrastructure. CloudWatch metrics showed the work was waiting on the database, not CPU, so more workers could run at once.',
                        'Cut a job-board integration\'s API requests by 88%. Proved field by field that one list request already returned the data being fetched one job at a time.',
                        'Cut median job-matching time from 728 to 68 milliseconds in a QA-data benchmark, while ranking every eligible job, not just a shortlist.',
                        'Shipped React and TypeScript onboarding that asks job seekers only the questions their job matches need, so returning seekers never repeat it. Also built search filters, keyword search with suggestions, and a location picker.',
                        'Built 2 Go microservices on AWS for a healthcare platform (Apr to Jun 2026). They turned a scanned multipage lab report into structured data in 62 seconds in development runs. One validation check covered every supported LLM provider and sent uncertain results to human-in-the-loop (HITL) review.',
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
