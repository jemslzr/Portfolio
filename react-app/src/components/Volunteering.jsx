import { useState } from 'react';
import { VOLUNTEERING } from '../data/portfolioData';

function buildOsmEmbedUrl(lat, lng) {
  const delta = 0.008;
  const bbox = `${(lng - delta).toFixed(4)},${(lat - delta).toFixed(4)},${(lng + delta).toFixed(4)},${(lat + delta).toFixed(4)}`;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`;
}

export default function Volunteering() {
  const [selectedIdx, setSelectedIdx] = useState(2); // Python Asia @ DLSU default or 0
  const activeItem = VOLUNTEERING[selectedIdx] || VOLUNTEERING[0];
  const mapUrl = buildOsmEmbedUrl(activeItem.lat, activeItem.lng);
  const gmapsUrl = `https://www.google.com/maps/search/?api=1&query=${activeItem.lat},${activeItem.lng}`;

  return (
    <section id="volunteering">
      <div className="container">
        <div className="section-header fade-up">
          <p className="section-eyebrow">07 / Giving Back</p>
          <h2 className="section-title">
            Volunteer <em>Activities</em>
          </h2>
        </div>

        <div className="vol-map-layout fade-up">
          <div className="vol-ledger">
            {VOLUNTEERING.map((item, idx) => {
              const isActive = idx === selectedIdx;
              return (
                <article
                  className={`vol-row${isActive ? ' active' : ''}`}
                  key={item.title}
                  onClick={() => setSelectedIdx(idx)}
                >
                  <div>
                    <div className="vol-row-head">
                      <span className="vol-date-col">{item.date}</span>
                      <span className="vol-venue-tag">{item.venue}</span>
                    </div>
                    <h3 className="vol-title">{item.title}</h3>
                    <p className="vol-org">{item.org}</p>
                    <p className="vol-desc">{item.description}</p>
                  </div>

                  <div className="vol-row-actions">
                    <button
                      type="button"
                      className="vol-map-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedIdx(idx);
                      }}
                    >
                      {isActive ? 'Pinned on Map' : 'Locate Pin'}
                    </button>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="vol-view-btn"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {item.ctaLabel || 'View ↗'}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="vol-map-stage" aria-live="polite">
            <div className="vol-map-frame-wrap">
              <iframe
                title={`Map of ${activeItem.venue}`}
                src={mapUrl}
                className="vol-map-iframe"
                loading="lazy"
              />
            </div>
            <div className="vol-map-meta">
              <div>
                <p className="vol-map-kicker">Event Location · {activeItem.date}</p>
                <h3 className="vol-map-title">{activeItem.venue}</h3>
                <p className="vol-map-coords">
                  {activeItem.lat.toFixed(4)}° N, {activeItem.lng.toFixed(4)}° E
                </p>
              </div>
              <a
                href={gmapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="vol-gmaps-link"
              >
                Google Maps ↗
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
