import { useMemo } from 'react';
import { HERO_STATS } from '../data/portfolioData';
import { ArrowRightIcon } from './Icons';

export default function Hero() {
  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning — Welcome to My Portfolio';
    if (hour < 18) return 'Good Afternoon — Welcome to My Portfolio';
    return 'Good Evening — Welcome to My Portfolio';
  }, []);

  return (
    <section id="home">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <p className="hero-dateline" id="heroGreeting">
              {greeting}
            </p>

            <h1 className="hero-name">
              Hello, I&apos;m
              <br />
              <em>Clarisse Jem Salazar</em>
            </h1>

            <p className="hero-tagline">
              Computer Science Student · StellarPH 100 Awardee · Tech Student-Leader &amp; Events Photographer
            </p>

            <p className="hero-bio">
              Cybersecurity- and AI-focused developer with hands-on experience in cloud engineering,
              automation workflows, and full-stack web applications.
            </p>

            <div className="hero-cta">
              <a href="#projects" className="btn-primary">
                View My Work <ArrowRightIcon />
              </a>
              <a href="#contact" className="btn-outline">
                Get in Touch
              </a>
            </div>

            <div className="hero-stats">
              {HERO_STATS.map((stat) => (
                <div className="stat-card" key={stat.label}>
                  <div className="stat-num">{stat.num}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-photo-frame">
              <div className="hero-photo-inner">
                <img
                  src="pics/pycon.jpg"
                  alt="Clarisse Jem Salazar speaking at PythonAsia 2026"
                  className="hero-photo"
                />
                <div className="hero-photo-caption">
                  <div>
                    <strong>Clarisse Jem Salazar</strong>
                    <span>Cloud · Cybersecurity · AI</span>
                  </div>
                  <span className="hero-photo-badge">PUP Manila</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
