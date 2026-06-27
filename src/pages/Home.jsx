import React from 'react';

const skills = [
  { category: 'Languages', items: ['Python', 'Java', 'C', 'MATLAB'] },
  { category: 'Libraries', items: ['Pandas', 'Scikit-learn', 'React.js', 'Node.js', 'Express.js'] },
  { category: 'Web & DB', items: ['HTML', 'CSS', 'MongoDB', 'JWT', 'REST APIs'] },
  { category: 'Interests', items: ['AI / ML', 'DevOps', 'Business Analytics', 'Operations'] },
];

function Home() {
  return (
    <div className="page home-page">

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero__tag">CS Undergrad @ Mahindra University</div>
        <h1 className="hero__name">
          Sunkara<br />
          <span className="hero__name--accent">Ruthik</span>
        </h1>
        <p className="hero__sub">
          Building intelligent systems at the intersection of data, networks, and people.
        </p>
        <div className="hero__links">
          <a href="https://github.com/Ruthik5689" target="_blank" rel="noreferrer" className="btn btn--outline">GitHub</a>
          <a href="https://linkedin.com/in/sunkararuthik" target="_blank" rel="noreferrer" className="btn btn--outline">LinkedIn</a>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="section">
        <h2 className="section__title">About Me</h2>
        <p className="section__text">
          I'm a third-year Computer Science student at Mahindra University, Hyderabad,
          graduating in July 2027. I'm interested in applying machine learning and data
          engineering to real-world problems including credit risk estimation, building smarter
          search tools and exploring how AI intersects with healthcare. Outside academics,
          I coordinate events, manage film productions, and contribute to computer vision
          research at my university's CV Club.
        </p>
      </section>

      {/* ── RESEARCH INTERESTS ── */}
      <section className="section">
        <h2 className="section__title">Research Interests</h2>
        <div className="interest-grid">
          {[
            { title: 'AI / Machine Learning', desc: 'Supervised learning, model evaluation, and applied ML for finance and health domains.' },
            { title: 'DevOps & Systems', desc: 'Deployment pipelines, infrastructure as code, and operationalising models at scale.' },
            { title: 'Business Analytics', desc: 'Data-driven decision making, KPI dashboards, and translating business problems into analytical solutions.' },
            { title: 'Big Data & Analytics', desc: 'Parallel computing, streaming algorithms, and large-scale data processing with OpenMP and Hadoop.' },
          ].map((item) => (
            <div className="interest-card" key={item.title}>
              <h3 className="interest-card__title">{item.title}</h3>
              <p className="interest-card__desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── WORK EXPERIENCE ── */}
      <section className="section">
        <h2 className="section__title">Work Experience</h2>
        <div className="exp-list">

          <div className="exp-card">
            <div className="exp-card__header">
              <div>
                <h3 className="exp-card__role">Product Management Intern</h3>
                <span className="exp-card__company">Exotic Flora</span>
              </div>
              <span className="exp-card__date">Dec 2025 – Jan 2026</span>
            </div>
            <ul className="exp-card__bullets">
              <li>Assisted in the development of Plant Wizard, an AI-powered plant recommendation system achieving 90% recommendation accuracy across 100+ validated test cases.</li>
              <li>Contributed to the redesign of B2C and commercial platforms through user research, wireframing, and feature testing, helping improve add-to-cart ratio and customer conversions.</li>
              <li>Collaborated with marketing, sales, and development teams to support AI feature integration, campaign execution, and workflow optimization.</li>
            </ul>
          </div>

          <div className="exp-card">
            <div className="exp-card__header">
              <div>
                <h3 className="exp-card__role">Operations Management Intern</h3>
                <span className="exp-card__company">Avanti Feeds Ltd.</span>
              </div>
              <span className="exp-card__date">Jun 2025 – Jul 2025</span>
            </div>
            <ul className="exp-card__bullets">
              <li>Gained end-to-end operational exposure across HR, Accounts, Material Sourcing, Quality Control, Production, and Logistics departments.</li>
              <li>Explored the complete shrimp lifecycle at Avanti Frozen Foods, from hatchery and farming to processing, grading, freezing, and export packaging.</li>
              <li>Developed understanding of technology integration, operations management, and supply chain processes in large-scale food manufacturing and global export operations.</li>
            </ul>
          </div>

        </div>
      </section>

      {/* ── SKILLS ── */}
      <section className="section">
        <h2 className="section__title">Skills</h2>
        <div className="skills-block">
          {skills.map((group) => (
            <div className="skill-group" key={group.category}>
              <span className="skill-group__label">{group.category}</span>
              <div className="skill-group__tags">
                {group.items.map((s) => (
                  <span className="tag" key={s}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PERSONAL DETAILS ── */}
      <section className="section">
        <h2 className="section__title">Contact</h2>
        <div className="details-grid">
          <div className="detail-row">
            <span className="detail-row__label">Name</span>
            <span className="detail-row__value">Sunkara Ruthik</span>
          </div>
          <div className="detail-row">
            <span className="detail-row__label">Phone</span>
            <span className="detail-row__value">+91 91820 66027</span>
          </div>
          <div className="detail-row">
            <span className="detail-row__label">Personal Email</span>
            <a href="mailto:sunkararuthik@gmail.com" className="detail-row__value detail-row__link">
              sunkararuthik@gmail.com
            </a>
          </div>
          <div className="detail-row">
            <span className="detail-row__label">College Email</span>
            <a href="mailto:se23ucse167@mahindrauniversity.edu.in" className="detail-row__value detail-row__link">
              se23ucse167@mahindrauniversity.edu.in
            </a>
          </div>
          <div className="detail-row">
            <span className="detail-row__label">University</span>
            <span className="detail-row__value">Mahindra University, Hyderabad</span>
          </div>
          <div className="detail-row">
            <span className="detail-row__label">Degree</span>
            <span className="detail-row__value">B.Tech Computer Science — July 2027</span>
          </div>
        </div>
      </section>

      {/* ── CERTIFICATIONS ── */}
      <section className="section">
        <h2 className="section__title">Certifications</h2>
        <div className="cert-list">
          <div className="cert-item">
            <span className="cert-item__name">ERM Level 1 Certified</span>
            <span className="cert-item__issuer">IRM — Institute of Risk Management</span>
          </div>
          <div className="cert-item">
            <span className="cert-item__name">MATLAB Onramp</span>
            <span className="cert-item__issuer">MathWorks</span>
          </div>
          <div className="cert-item">
            <span className="cert-item__name">C Programming</span>
            <span className="cert-item__issuer">AH Career</span>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;
