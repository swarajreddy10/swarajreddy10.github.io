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
                        'Before any code existed, wrote the job-sourcing proposal SpotMyJob now follows: where to get jobs, and with what rights. Later cut a job-board integration\'s requests by 88% by proving that its list endpoint already returned the data being fetched job by job.',
                        'Shipped React and TypeScript onboarding that asks job seekers only for what their match score still needs, so returning seekers never repeat it. Also built search filters, keyword search with suggestions, and a location picker.',
                        'Built 2 Go microservices for a healthcare platform (Apr to Jun 2026) that turned lab reports into structured data on AWS Step Functions. Interchangeable LLM providers sat behind one validation gate that sent uncertain results to human review. In development, a multipage lab report went from a scanned file to a structured result in 62 seconds.',
                        'Rebuilt job matching to score every eligible job in one SQL statement, not just a shortlist, so none is left out of a seeker\'s results. Median latency still fell from 728 milliseconds to 68 milliseconds on a local copy of QA data.',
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
