import { EDUCATION } from '../data/credentials';

export default function Education() {
    return (
        <section id="education" className="content-section" aria-labelledby="education-title">
            <div className="section-shell">
                <header className="section-header">
                    <h2 id="education-title">Education.</h2>
                </header>

                <article className="cert-card cert-card-degree">
                    <span className="cert-category">Degree</span>
                    <h3>{EDUCATION.degree}</h3>
                    <p className="cert-grade">{EDUCATION.grade}</p>
                    <div className="cert-meta">
                        <span>{EDUCATION.school}</span>
                        <span>{EDUCATION.dates}</span>
                    </div>
                </article>
            </div>
        </section>
    );
}
