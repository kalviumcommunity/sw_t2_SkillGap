function AboutPage() {
  return (
    <main className="page-container about-page">
      <h1>About SkillGap</h1>


      <p>
        SkillGap is a skill analysis platform designed to help
        students understand how their current skills compare
        with the requirements of their desired job roles.
      </p>


      <h2>How It Works</h2>


      <div className="about-steps">
        <article className="feature-card">
          <h3>1. Enter Your Skills</h3>
          <p>Add the technical skills you currently possess.</p>
        </article>


        <article className="feature-card">
          <h3>2. Enter Job Requirements</h3>
          <p>Add the skills required for your target job.</p>
        </article>


        <article className="feature-card">
          <h3>3. View Your Analysis</h3>
          <p>See matched skills, missing skills and your match percentage.</p>
        </article>
      </div>
    </main>
  );
}


export default AboutPage;