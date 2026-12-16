
function Skills() {
  return (
    <section id="skills" className="skills section-container">
      <div className="section-heading">
        <p className="section-eyebrow">MY TOOLKIT</p>
        <h2>Technical Skills</h2>
        <p className="section-description">
          Tools and technologies used across automation,
          application testing, and software development.
        </p>
      </div>

      <div className="skills-grid">
        <div className="skill-card">
          <h3>Automation & Programming</h3>
          <ul>
            <li>Java</li>
            <li>Selenium WebDriver</li>
            <li>Data-Driven Frameworks</li>
            <li>JavaScript</li>
          </ul>
        </div>

        <div className="skill-card">
          <h3>API & Integration Testing</h3>
          <ul>
            <li>Postman</li>
            <li>Insomnia</li>
            <li>Charles Proxy</li>
            <li>API Validation</li>
          </ul>
        </div>

        <div className="skill-card">
          <h3>Application Testing</h3>
          <ul>
            <li>iOS & Android</li>
            <li>BrowserStack</li>
            <li>Regression Testing</li>
            <li>Smoke Testing</li>
            <li>Cross-Platform Testing</li>
          </ul>
        </div>

        <div className="skill-card">
          <h3>Development & Infrastructure</h3>
          <ul>
            <li>Spring Boot</li>
            <li>Angular</li>
            <li>Docker</li>
            <li>Git</li>
            <li>MariaDB & SQL</li>
          </ul>
        </div>

        <div className="skill-card">
          <h3>Test Management & Quality</h3>
          <ul>
            <li>qTest</li>
            <li>Jira</li>
            <li>Defect Management</li>
            <li>Root-Cause Analysis</li>
            <li>Requirements Traceability</li>
          </ul>
        </div>

        <div className="skill-card">
          <h3>Web Technologies</h3>
          <ul>
            <li>HTML</li>
            <li>CSS</li>
            <li>Tailwind CSS</li>
            <li>JavaScript</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Skills
