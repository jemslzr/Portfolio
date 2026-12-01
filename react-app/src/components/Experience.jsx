import { useEffect, useRef, useState } from 'react';
import { LEADERSHIP_EXPERIENCE, WORK_EXPERIENCE } from '../data/portfolioData';

function TimelineColumn({ title, items, hidden, revealed }) {
  return (
    <div className={`exp-group-card${revealed ? ' visible' : ''}${hidden ? ' is-hidden' : ''}`}>
      <h3 className="exp-group-title">
        <span>{title}</span>
        <span className="exp-count-badge">{items.length} Roles</span>
      </h3>
      <div className="timeline">
        {items.map((item, idx) => (
          <div
            className="tl-item"
            style={{ '--stagger': idx }}
            key={`${item.role}-${item.org}`}
          >
            <div className="tl-dot" />
            <div className="tl-content">
              <div className="tl-meta-row">
                <span className="tl-date">{item.date}</span>
                {item.location && <span className="tl-location">{item.location}</span>}
              </div>
              <h4 className="tl-role">{item.role}</h4>
              <div className="tl-org-row">
                <p className="tl-org">{item.org}</p>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="check-company-btn"
                >
                  Check Org ↗
                </a>
              </div>
              <ul className="tl-list">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Experience() {
  const [view, setView] = useState('both');
  const [revealed, setRevealed] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setRevealed(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" ref={sectionRef}>
      <div className="container">
        <div className="section-header fade-up">
          <div className="section-header-row">
            <div>
              <p className="section-eyebrow">04 / Experience &amp; Leadership</p>
              <h2 className="section-title">
                Work &amp; <em>Leadership</em>
              </h2>
            </div>

            <div className="exp-tabs" role="group" aria-label="Filter timeline columns">
              {[
                { key: 'both', label: 'All (12)' },
                { key: 'work', label: 'Work (5)' },
                { key: 'leadership', label: 'Leadership (7)' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  className={`exp-tab-btn${view === tab.key ? ' active' : ''}`}
                  aria-pressed={view === tab.key}
                  onClick={() => setView(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className={`exp-cols${view !== 'both' ? ' single-col' : ''}`}>
          <TimelineColumn
            title="Work Experience"
            items={WORK_EXPERIENCE}
            hidden={view === 'leadership'}
            revealed={revealed}
          />
          <TimelineColumn
            title="Leadership Experience"
            items={LEADERSHIP_EXPERIENCE}
            hidden={view === 'work'}
            revealed={revealed}
          />
        </div>
      </div>
    </section>
  );
}
