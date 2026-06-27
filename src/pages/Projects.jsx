import React from 'react';

const projects = [
  {
    id: 1,
    title: 'Restaurant Demand Prediction System (RDPS)',
    description:
      'A demand forecasting system for restaurant kitchen operations using historical sales data, weather variables via Open-Meteo API, public holiday calendars, and Telugu Panchangam features to predict daily demand patterns. Translates ML outputs into actionable kitchen decisions — prep quantities, staffing estimates, and 7-day rolling forecasts — enabling inventory optimization and reducing food waste.',
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Open-Meteo API'],
    github: 'https://github.com/Ruthik5689',
    year: '2025',
  },
  {
    id: 2,
    title: 'SeatServe',
    description:
      'A multi-tenant QR-based in-seat food ordering platform for multiplexes with integrated digital payments via Razorpay. Moviegoers scan a QR code at their seat to browse the menu and place orders at any point during the movie. Built with a white-labeled system and real-time admin dashboards for order tracking and seat-level delivery management.',
    tech: ['React.js', 'Node.js', 'Express.js', 'Razorpay API'],
    github: 'https://github.com/Ruthik5689',
    year: '2025',
  },
  {
    id: 3,
    title: 'EstateMap — Real Estate Listing Platform',
    description:
      'A full-stack real estate platform using React, Node.js, Express.js, and MongoDB with JWT authentication and RESTful APIs for property management. Features interactive map-based property search, EMI calculator, Cloudinary image uploads, and CI/CD deployment using GitHub Actions, Vercel, and Render.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Cloudinary', 'GitHub Actions'],
    github: 'https://github.com/Ruthik5689',
    year: '2025',
  },
  {
    id: 4,
    title: 'AI-Based Health Monitoring System',
    description:
      'An AI-driven health monitoring system tracking daily vitals including blood pressure, glucose, and pulse, and analyzing trends using historical patient data. Implements anomaly detection with personalized alerts and guidance, including automated recommendations on when to seek medical attention.',
    tech: ['Python', 'Machine Learning', 'Data Analysis'],
    github: 'https://github.com/Ruthik5689',
    year: '2025',
  },
  {
    id: 5,
    title: 'Credit Risk Estimation Model',
    description:
      'A hybrid regression-classification ML pipeline to predict borrower default probability and expected loss using Lending Club data. Combines classification and regression outputs to compute Expected Loss (PD × LGD × EAD), enhancing credit risk estimation accuracy.',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'Machine Learning'],
    github: 'https://github.com/Ruthik5689',
    year: '2024',
  },
  /*
    ── Add your next project below ──
    {
      id: 6,
      title: 'Your Project Name',
      description: 'What it does.',
      tech: ['Tech1', 'Tech2'],
      github: 'https://github.com/Ruthik5689/your-repo',
      year: '2025',
    },
  */
];

function Projects() {
  return (
    <div className="page projects-page">
      <section className="page-header">
        <h1 className="page-header__title">Projects</h1>
        <p className="page-header__sub">
          Things I've built — from ML pipelines to full-stack platforms.
        </p>
      </section>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.id}>
            <div className="project-card__top">
              <span className="project-card__year">{project.year}</span>
              <h2 className="project-card__title">{project.title}</h2>
              <p className="project-card__desc">{project.description}</p>
            </div>
            <div className="project-card__bottom">
              <div className="project-card__tags">
                {project.tech.map((t) => (
                  <span className="tag" key={t}>{t}</span>
                ))}
              </div>
              <a href={project.github} target="_blank" rel="noreferrer" className="btn btn--ghost">
                View on GitHub →
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Projects;
