// Every fact on this site lives in data/. The career toolkit's master facts are the source:
// its scripts/check-public-claims.py fails when a figure here is missing from them.
export const PROFILE = {
    name: 'Swaraj Reddy',
    fullName: 'Swaraj Chandra Reddy M',
    role: 'Software Engineer',
    location: 'Hyderabad, India',
    focus: 'Full-Stack · Applied AI · Go · PostgreSQL · React · AWS',
    // Also the social image's text, so it stays one sentence.
    positioning: 'I deliver Go, PostgreSQL, and React applications on AWS from design to deployment at a fast-paced startup.',
    strengths: 'I resolve performance bottlenecks, build LLM features with validation and evaluation, and work with cross-functional teams, using Claude Code and Codex for AI-assisted development.',
    // The hero's proof line, with its figure emphasised.
    proof: { lead: 'On SpotMyJob, I increased job-processing throughput by ', figure: '64%', tail: ' with no added infrastructure.' },
    availability: 'Open to full-stack, backend, platform, and AI engineering roles: remote, hybrid, or on-site.',
    description: 'Swaraj Reddy, Software Engineer in full-stack development and applied AI, delivering Go, PostgreSQL, and React applications on AWS from design to deployment.',
};

export const NAV_LINKS = [
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Contact', href: '#contact', id: 'contact' },
];

export const SOCIAL_LINKS = [
    {
        label: 'Email',
        value: 'swarajchandra22@gmail.com',
        href: 'mailto:swarajchandra22@gmail.com',
        hint: 'Email',
        icon: 'mail',
    },
    {
        label: 'LinkedIn',
        value: 'linkedin.com/in/swarajreddy',
        href: 'https://linkedin.com/in/swarajreddy',
        hint: 'LinkedIn',
        icon: 'linkedin',
        external: true,
    },
    {
        label: 'GitHub',
        value: 'github.com/swarajreddy10',
        href: 'https://github.com/swarajreddy10',
        hint: 'GitHub',
        icon: 'github',
        external: true,
    },
];

export const RESUME_PATH = '/Swarajreddy_Software_Engineer.pdf';

// GoatCounter site code (the MYCODE in https://MYCODE.goatcounter.com). Null renders no counter.
export const GOATCOUNTER_CODE = 'swarajreddy';
