import { EDUCATION, HOBBIES, ROLES } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="section-header fade-up">
          <p className="section-eyebrow">01 / Who I Am</p>
          <h2 className="section-title">
            About <em>Me</em>
          </h2>
        </div>

        {/* High-Exposure Personal Background Banner */}
        <div className="about-spotlight-banner fade-up">
          <p className="about-lead-copy">
            Cybersecurity-focused student leader with hands-on experience in{' '}
            <strong>cloud engineering</strong>, <strong>data privacy &amp; security consulting</strong>,{' '}
            <strong>automation</strong>, and <strong>software development</strong>. Recognized by StellarPH as
            one of the <strong>100 Brightest Minds Under 30</strong> in the Philippines and contributes
            to the tech community as a <strong>Microsoft Student Ambassador</strong>.
          </p>
        </div>

        <div className="about-layout">
          <div className="about-side-stack">
            <div className="glass-panel fade-up">
              <div className="about-photo-wrap">
                <img
                  src="pics/talk.JPG"
                  alt="Clarisse Jem Salazar delivering a tech talk on blockchain security"
                  className="about-photo"
                  loading="lazy"
                />
              </div>
              <p className="about-photo-note">
                Speaking on blockchain security &amp; threat resilience
              </p>
            </div>

            <div className="glass-panel fade-up">
              <h3 className="editorial-subhead">Hobbies &amp; Interests</h3>
              <ul className="chip-list">
                {HOBBIES.map((hobby) => (
                  <li className="chip" key={hobby}>
                    {hobby}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="about-main-stack">
            <div className="glass-panel fade-up">
              <h3 className="editorial-subhead">Global Roles &amp; Affiliations</h3>
              <div className="role-rows">
                {ROLES.map((role) => (
                  <div className="role-item" key={role.title}>
                    <div className="role-badge">
                      <img src={role.badge} alt={role.alt} loading="lazy" />
                    </div>
                    <div className="role-body">
                      <h4>{role.title}</h4>
                      <p>{role.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-panel fade-up">
              <h3 className="editorial-subhead">Education</h3>
              <div className="edu-list">
                {EDUCATION.map((item) => (
                  <div className="edu-item" key={item.degree}>
                    <div>
                      <strong>{item.degree}</strong>
                      <span>{item.school}</span>
                    </div>
                    <span className="edu-year">{item.year}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
