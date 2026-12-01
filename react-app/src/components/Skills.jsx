import { SKILL_CLUSTERS } from '../data/portfolioData';
import { CategoryIcon } from './Icons';

export default function Skills() {
  const totalTools = SKILL_CLUSTERS.reduce((sum, c) => sum + c.items.length, 0);

  return (
    <section id="skills">
      <div className="container">
        <div className="section-header fade-up">
          <p className="section-eyebrow">02 / Capabilities</p>
          <h2 className="section-title">
            Soft Skills, Tools &amp; <em>Languages</em>
          </h2>
        </div>

        <div className="skills-summary-bar fade-up">
          <p>
            <strong>Core Stack Coverage:</strong> Security telemetry &amp; frameworks (Wazuh, Burpsuite, Wireshark),
            multi-cloud engineering (Azure, AWS), full-stack development, analytics, and team delivery.
          </p>
          <span className="skills-count-pill">{totalTools} Capabilities · 4 Domains</span>
        </div>

        <div className="skills-spec-grid">
          {SKILL_CLUSTERS.map((cluster, idx) => (
            <article className="skill-cluster fade-up" key={cluster.title}>
              <div className="cluster-head">
                <div className="cluster-title-group">
                  <div className="cluster-icon-box">
                    <CategoryIcon name={cluster.icon} size={18} />
                  </div>
                  <h3>{cluster.title}</h3>
                </div>
                <span className="cluster-num">{String(idx + 1).padStart(2, '0')}</span>
              </div>
              <p className="cluster-sub">{cluster.subtitle}</p>
              <ul className="stack-list">
                {cluster.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
