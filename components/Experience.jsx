import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION, EXPERIENCE } from '../data/experience';

export default function Experience() {
    const { intro, companies } = EXPERIENCE;
    return (
        <section id="experience" className="content-section" aria-labelledby="experience-title">
            <div className="section-shell">
                <header className="section-header">
                    <h2 id="experience-title">Professional experience.</h2>
                    <p>{intro}</p>
                </header>

                <div className="experience-list">
                    {companies.map(company => (
                        <article className="experience-card" key={company.name}>
                            <header className="experience-card-header">
                                <h3>
                                    <a
                                        className="experience-company-link"
                                        href={company.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`${company.name} company website, opens in a new tab`}
                                    >
                                        {company.name}
                                    </a>
                                </h3>
                                <p className="experience-meta">
                                    <MapPin size={14} aria-hidden="true" /> {company.location}
                                </p>
                            </header>

                            <div className="experience-roles">
                                {company.roles.map(role => (
                                    <section className="experience-role" key={`${role.title}-${role.start}`}>
                                        <h4>{role.title}</h4>
                                        <p className="experience-period">
                                            <time dateTime={role.start}>{role.startLabel}</time> to {role.endLabel}
                                        </p>
                                        <ul className="experience-highlights">
                                            {role.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
                                        </ul>
                                    </section>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>

                <div className="experience-notes">
                    <div className="experience-note">
                        <GraduationCap size={18} aria-hidden="true" />
                        <span><strong>Education:</strong> {EDUCATION}</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
