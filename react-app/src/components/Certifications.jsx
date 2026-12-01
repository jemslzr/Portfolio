import { useState } from 'react';
import { CERTIFICATIONS } from '../data/portfolioData';

export default function Certifications({ onOpenCert }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeCert = CERTIFICATIONS[selectedIndex];

  return (
    <section id="certifications">
      <div className="container">
        <div className="section-header fade-up">
          <p className="section-eyebrow">05 / Credentials</p>
          <h2 className="section-title">
            Certifications &amp; <em>Training</em>
          </h2>
        </div>

        <div className="cert-archive fade-up">
          <div className="cert-ledger" role="listbox" aria-label="Certifications list">
            {CERTIFICATIONS.map((cert, idx) => {
              const isActive = idx === selectedIndex;
              return (
                <div className={`cert-row${isActive ? ' active' : ''}`} key={cert.title}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    className="cert-row-btn"
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onFocus={() => setSelectedIndex(idx)}
                    onClick={() => {
                      setSelectedIndex(idx);
                      onOpenCert(cert.image, cert.modalTitle);
                    }}
                  >
                    <span className="cert-row-num">{String(idx + 1).padStart(2, '0')}</span>
                    <div>
                      <p className="cert-row-issuer">{cert.issuer}</p>
                      <h3 className="cert-row-title">{cert.title}</h3>
                      <p className="cert-row-desc">{cert.description}</p>
                    </div>
                    <span className="cert-row-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          <aside className="cert-stage" aria-live="polite">
            <div className="cert-stage-frame">
              <img src={activeCert.image} alt={activeCert.modalTitle} />
            </div>
            <div className="cert-stage-meta">
              <div>
                <p className="cert-stage-issuer">{activeCert.issuer}</p>
                <h3 className="cert-stage-title">{activeCert.title}</h3>
              </div>
              <button
                type="button"
                className="cert-zoom-btn"
                onClick={() => onOpenCert(activeCert.image, activeCert.modalTitle)}
              >
                Expand ↗
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
