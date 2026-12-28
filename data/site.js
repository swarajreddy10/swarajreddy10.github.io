// Every fact on this site lives in data/. The career toolkit's master facts are the source:
// its scripts/check-public-claims.py fails when a figure here is missing from them.
export const PROFILE = {
    // The full legal name, as on every certificate and ID; the site shows no shorter form.
    name: 'Swaraj Chandra Reddy Mamidi',
    role: 'Software Engineer',
    location: 'Hyderabad, India',
    stack: 'Go · TypeScript · Python · React · PostgreSQL · AWS',
    // The one idea the site argues for: the hero's headline and the social image's text.
    positioning: 'Curious enough to start something new, careful enough to finish it.',
    // The hero's paragraphs. No employer, year or figure: those belong in the sections below.
    introduction: [
        'I work across backend systems, web products, and applied AI. I start with what people need, let evidence guide my decisions, and own my work from design to operation.',
        'I use AI in the products I build and in how I build them, and I take responsibility for what it produces. I enjoy learning unfamiliar systems, explaining complex ideas simply, and working with cross-functional teams that challenge my thinking.',
    ],
    // The hero's short line; the contact section gives the full one.
    openTo: 'Open to full-stack, backend, platform, and AI engineering roles',
    availability: 'Open to full-stack, backend, platform, and AI engineering roles: remote, hybrid, or on-site.',
    description: 'Swaraj Chandra Reddy Mamidi is a full-stack software engineer, curious enough to start something new and careful enough to finish it, across backend systems, web products, and applied AI.',
};

export const NAV_LINKS = [
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Education', href: '#education', id: 'education' },
    { label: 'Certifications', href: '#certifications', id: 'certifications' },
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

// Built by warehouse/portfolio/hero-photo/make_hero_photo.py (--as-is) from MSCR.jpg, the candidate's chosen
// photo. It is 439px wide, so no size above 640 is offered: a larger one would only be enlarged.
export const HERO_PHOTO = {
    src: '/images/swaraj-reddy-640.webp',
    srcSet: '/images/swaraj-reddy-320.webp 320w, /images/swaraj-reddy-640.webp 640w',
    width: 640,
    height: 626,
    alt: 'Portrait of Swaraj Chandra Reddy Mamidi',
};

// GoatCounter site code (the MYCODE in https://MYCODE.goatcounter.com). Null renders no counter.
export const GOATCOUNTER_CODE = 'swarajreddy';
