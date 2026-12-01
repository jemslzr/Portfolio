import { useState } from 'react';
import { BLOGS } from '../data/portfolioData';

function getDomain(url) {
  try {
    return new URL(url).hostname;
  } catch (err) {
    return 'external link';
  }
}

export default function Blogs() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activePost = BLOGS[selectedIndex];

  return (
    <section id="blogs">
      <div className="container">
        <div className="section-header fade-up">
          <p className="section-eyebrow">06 / Writing &amp; Features</p>
          <h2 className="section-title">
            Published <em>Blogs</em>
          </h2>
        </div>

        <div className="blogs-archive fade-up">
          <aside className="blog-stage" aria-live="polite">
            <div>
              <div className="blog-lead-kicker">
                <span className="blog-stage-num">
                  {String(selectedIndex + 1).padStart(2, '0')} / {String(BLOGS.length).padStart(2, '0')}
                </span>
                <span>{activePost.publisher}</span>
                <span className="sep" aria-hidden="true" />
                <span>{activePost.topic}</span>
              </div>
              <h3 className="blog-lead-title">{activePost.title}</h3>
              <p className="blog-lead-excerpt">{activePost.excerpt}</p>
            </div>

            <div className="blog-stage-footer">
              <span className="blog-domain">{getDomain(activePost.url)}</span>
              <a
                href={activePost.url}
                target="_blank"
                rel="noopener noreferrer"
                className="blog-read-link"
              >
                Read Article ↗
              </a>
            </div>
          </aside>

          <div className="blog-ledger">
            {BLOGS.map((post, idx) => {
              const isActive = idx === selectedIndex;
              return (
                <article
                  className={`blog-row${isActive ? ' active' : ''}`}
                  key={post.url}
                  onMouseEnter={() => setSelectedIndex(idx)}
                >
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="blog-row-link"
                    onFocus={() => setSelectedIndex(idx)}
                  >
                    <span className="blog-row-num">{String(idx + 1).padStart(2, '0')}</span>
                    <div>
                      <div className="blog-dispatch-meta">
                        <strong>{post.publisher}</strong>
                        <span>· {post.topic}</span>
                      </div>
                      <h3 className="blog-dispatch-title">{post.title}</h3>
                      <p className="blog-dispatch-excerpt">{post.excerpt}</p>
                    </div>
                    <span className="blog-row-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
