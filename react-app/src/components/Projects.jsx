import { useCallback, useEffect, useState } from 'react';
import {
  GITHUB_USERNAME,
  LANGUAGE_COLORS,
  PROJECTS,
} from '../data/portfolioData';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PauseIcon,
  PlayIcon,
  RefreshIcon,
} from './Icons';

function safeHttpUrl(url) {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : null;
  } catch (err) {
    return null;
  }
}

function formatUpdatedDate(isoDate) {
  if (!isoDate) return '';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export default function Projects({ onPreviewImage }) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isPausedByHover, setIsPausedByHover] = useState(false);

  const [repos, setRepos] = useState([]);
  const [loadingRepos, setLoadingRepos] = useState(true);
  const [repoError, setRepoError] = useState('');

  const totalSlides = PROJECTS.length;

  const goToSlide = useCallback(
    (idx) => {
      setSlideIndex(((idx % totalSlides) + totalSlides) % totalSlides);
    },
    [totalSlides]
  );

  const nextSlide = useCallback(() => goToSlide(slideIndex + 1), [goToSlide, slideIndex]);
  const prevSlide = useCallback(() => goToSlide(slideIndex - 1), [goToSlide, slideIndex]);

  useEffect(() => {
    if (!isPlaying || isPausedByHover) return undefined;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % totalSlides);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPlaying, isPausedByHover, totalSlides]);

  const fetchGitHubRepos = useCallback(async () => {
    setLoadingRepos(true);
    setRepoError('');
    try {
      const response = await fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=10`,
        { headers: { Accept: 'application/vnd.github+json' } }
      );
      if (!response.ok) {
        throw new Error(`GitHub API responded with status ${response.status}`);
      }
      const data = await response.json();
      const filtered = (Array.isArray(data) ? data : [])
        .filter((repo) => !repo.fork && repo.name.toLowerCase() !== 'portfolio')
        .slice(0, 6);
      setRepos(filtered);
    } catch (err) {
      setRepos([]);
      setRepoError(
        'Unable to load live GitHub repositories right now (rate limit or offline). Visit github.com/jemslzr to view all repos.'
      );
    } finally {
      setLoadingRepos(false);
    }
  }, []);

  useEffect(() => {
    fetchGitHubRepos();
  }, [fetchGitHubRepos]);

  return (
    <section id="projects">
      <div className="container">
        <div className="section-header fade-up">
          <p className="section-eyebrow">03 / Selected Works</p>
          <h2 className="section-title">
            Projects <em>Slideshow</em>
          </h2>
        </div>

        {/* Interactive Slideshow */}
        <div
          className="slideshow-shell fade-up"
          onMouseEnter={() => setIsPausedByHover(true)}
          onMouseLeave={() => setIsPausedByHover(false)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') nextSlide();
            if (e.key === 'ArrowLeft') prevSlide();
          }}
          tabIndex={0}
          aria-roledescription="carousel"
          aria-label="Featured projects slideshow"
        >
          <div className="slideshow-topbar">
            <span className="slide-counter" aria-live="polite">
              {String(slideIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')} —{' '}
              {PROJECTS[slideIndex].title}
            </span>

            <div className="slideshow-controls">
              <button
                type="button"
                className="slide-ctrl-btn"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
              >
                {isPlaying ? <PauseIcon /> : <PlayIcon />}
                {isPlaying ? 'Pause' : 'Play'}
              </button>
              <button
                type="button"
                className="slide-ctrl-btn"
                onClick={prevSlide}
                aria-label="Previous project"
              >
                <ChevronLeftIcon /> Prev
              </button>
              <button
                type="button"
                className="slide-ctrl-btn"
                onClick={nextSlide}
                aria-label="Next project"
              >
                Next <ChevronRightIcon />
              </button>
            </div>
          </div>

          <div className="slideshow-viewport">
            <div
              className="slideshow-track"
              style={{ transform: `translateX(-${slideIndex * 100}%)` }}
            >
              {PROJECTS.map((project, idx) => (
                <article
                  className="project-slide"
                  key={project.id}
                  aria-hidden={idx !== slideIndex}
                >
                  <div className="project-img-wrap">
                    <img src={project.image} alt={project.alt} loading="lazy" />
                    <div className="project-overlay">
                      <button
                        type="button"
                        className="project-preview-btn"
                        tabIndex={idx === slideIndex ? 0 : -1}
                        onClick={() => onPreviewImage(project.image, project.previewTitle)}
                      >
                        Preview Screenshot
                      </button>
                    </div>
                  </div>

                  <div className="project-body">
                    <p className="project-tag">{project.tag}</p>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-caption">{project.description}</p>
                    <div className="tech-pills">
                      {project.tech.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                    <div className="project-actions">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link-arrow"
                        tabIndex={idx === slideIndex ? 0 : -1}
                      >
                        View on GitHub →
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-live-link"
                          tabIndex={idx === slideIndex ? 0 : -1}
                        >
                          Live Demo ↗
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="slideshow-thumbs" role="tablist" aria-label="Choose a project slide">
            {PROJECTS.map((project, idx) => {
              const isActive = idx === slideIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`slide-thumb-btn${isActive ? ' active' : ''}`}
                  onClick={() => goToSlide(idx)}
                >
                  <span className="slide-thumb-idx">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="slide-thumb-name">{project.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live GitHub API Feed */}
        <div className="github-feed-section fade-up">
          <div className="github-feed-header">
            <div>
              <p className="section-eyebrow">Live GitHub API</p>
              <h3 className="github-feed-title">
                Latest Repositories from{' '}
                <a
                  href={`https://github.com/${GITHUB_USERNAME}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @{GITHUB_USERNAME}
                </a>
              </h3>
            </div>
            <button
              type="button"
              className="refresh-btn"
              onClick={fetchGitHubRepos}
              disabled={loadingRepos}
              aria-label="Refresh GitHub repositories"
            >
              <RefreshIcon />
              Refresh Feed
            </button>
          </div>

          <div className={`github-status${repoError ? ' is-error' : ''}`} aria-live="polite">
            {loadingRepos
              ? `Fetching latest repositories from GitHub (@${GITHUB_USERNAME})...`
              : repoError || `Showing ${repos.length} recently updated repositories from GitHub.`}
          </div>

          <div className="github-repos-grid">
            {loadingRepos
              ? Array.from({ length: 6 }).map((_, idx) => (
                  <div className="repo-skeleton" aria-hidden="true" key={idx} />
                ))
              : repos.map((repo) => {
                  const repoUrl =
                    safeHttpUrl(repo.html_url) || `https://github.com/${GITHUB_USERNAME}`;
                  const liveUrl = safeHttpUrl(repo.homepage);

                  return (
                    <article className="repo-card" key={repo.id}>
                      <div>
                        <div className="repo-card-top">
                          <a
                            className="repo-name"
                            href={repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {repo.name}
                          </a>
                          <span className="repo-updated">
                            {formatUpdatedDate(repo.pushed_at || repo.updated_at)}
                          </span>
                        </div>
                        <p className="repo-desc">
                          {repo.description || `Public repository by @${GITHUB_USERNAME} on GitHub.`}
                        </p>
                      </div>

                      <div className="repo-meta">
                        <div className="repo-stats">
                          {repo.language && (
                            <span className="repo-lang">
                              <span
                                className="repo-lang-dot"
                                style={{
                                  backgroundColor:
                                    LANGUAGE_COLORS[repo.language] || 'var(--accent)',
                                }}
                              />
                              {repo.language}
                            </span>
                          )}
                          <span>★ {repo.stargazers_count ?? 0}</span>
                        </div>

                        <div className="repo-links">
                          {liveUrl && (
                            <a href={liveUrl} target="_blank" rel="noopener noreferrer">
                              Live ↗
                            </a>
                          )}
                          <a href={repoUrl} target="_blank" rel="noopener noreferrer">
                            Source →
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
          </div>
        </div>
      </div>
    </section>
  );
}
