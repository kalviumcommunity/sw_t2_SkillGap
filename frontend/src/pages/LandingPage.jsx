import { Link } from "react-router-dom";


function LandingPage() {
  return (
    <main className="landing-page">
      <section className="landing-hero">
        <p className="eyebrow">SKILLGAP — CAREER READINESS</p>


        <h1>
          Know Your Skills.
          <br />
          Discover Your Gap.
        </h1>


        <p className="hero-description">
          Compare your current skills with job requirements,
          identify missing skills and understand what you
          need to learn for your desired role.
        </p>


        <Link to="/analyze" className="primary-button">
          Analyze My Skills
        </Link>
      </section>


      <section className="features">
        <h2>How SkillGap Helps You</h2>


        <div className="feature-grid">
          <article className="feature-card">
            <h3>Skill Comparison</h3>
            <p>
              Compare your existing skills against the
              skills required for a job.
            </p>
          </article>


          <article className="feature-card">
            <h3>Identify Missing Skills</h3>
            <p>
              Find out which required skills you
              currently lack.
            </p>
          </article>


          <article className="feature-card">
            <h3>Matching Percentage</h3>
            <p>
              Understand how closely your skills match
              the selected job requirements.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}


export default LandingPage;