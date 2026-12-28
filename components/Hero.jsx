import { ArrowDown, Download, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { HERO_PHOTO, PROFILE, RESUME_PATH, SOCIAL_LINKS } from '../data/site';

const ICONS = { mail: Mail, linkedin: LinkedinIcon, github: GithubIcon };

export default function Hero() {
    return (
        <section id="home" className="hero-section" aria-labelledby="hero-title">
            <div className="hero-layout">
                {/* A static export has no image optimiser, so the sizes are prebuilt WebP files. The photo
                    is in the first screen, so it loads eagerly at high priority (web.dev, Optimize LCP). */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    className="hero-photo"
                    src={HERO_PHOTO.src}
                    srcSet={HERO_PHOTO.srcSet}
                    sizes="(max-width: 700px) 96px, 300px"
                    width={HERO_PHOTO.width}
                    height={HERO_PHOTO.height}
                    alt={HERO_PHOTO.alt}
                    fetchPriority="high"
                    decoding="async"
                />
                <div className="hero-content">
                    <p className="hero-role">{PROFILE.role} · {PROFILE.location}</p>
                    <h1 id="hero-title">{PROFILE.name}</h1>
                    <p className="hero-statement">{PROFILE.positioning}</p>
                    {PROFILE.introduction.map(paragraph => <p key={paragraph} className="hero-summary">{paragraph}</p>)}
                    <p className="hero-stack">{PROFILE.stack}</p>

                    <div className="hero-links">
                        <div className="hero-actions" role="group" aria-label="Portfolio actions">
                            <a className="button button-primary" href={RESUME_PATH} download data-goatcounter-click="resume-download">
                                <Download size={16} aria-hidden="true" /> Download resume
                            </a>
                            <a className="button button-secondary" href="#projects" data-goatcounter-click="view-projects">
                                View projects <ArrowDown className="button-arrow" size={16} aria-hidden="true" />
                            </a>
                        </div>

                        <div className="social-links" role="group" aria-label="Contact profiles">
                            {SOCIAL_LINKS.map(link => {
                                const Icon = ICONS[link.icon];
                                return (
                                    <a
                                        key={link.label}
                                        href={link.href}
                                        target={link.external ? '_blank' : undefined}
                                        rel={link.external ? 'noopener noreferrer' : undefined}
                                        aria-label={link.external ? `${link.label}, opens in a new tab` : link.label}
                                    >
                                        <Icon size={17} aria-hidden="true" />
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    <p className="hero-open">{PROFILE.openTo}</p>
                </div>
            </div>
        </section>
    );
}
