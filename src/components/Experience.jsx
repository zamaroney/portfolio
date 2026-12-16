
function Experience() {
  return (
    <section id="experience" className="experience section-container">
      <div className="section-heading">
        <p className="section-eyebrow">MY CAREER</p>
        <h2>Professional Experience</h2>
        <p className="section-description">
          Experience building test coverage, investigating defects,
          and supporting reliable software releases.
        </p>
      </div>

      <div className="experience-company">
        <h3>Cognizant</h3>
        <p className="experience-location">Davie, FL | Remote</p>

        <div className="experience-role">
          <div className="experience-role-header">
            <div>
              <h4>Senior QA Analyst</h4>
              <p className="experience-client">Client: Panera Bread</p>
            </div>
            <span>June 2025 – August 2026</span>
          </div>

          <ul>
            <li>
              Executed smoke, critical regression, and release validation
              testing across iOS, Android, and kiosk applications.
            </li>
            <li>
              Analyzed API requests and responses using Charles Proxy
              to investigate integration issues and isolate defects.
            </li>
            <li>
              Developed a test metrics dashboard tracking pass rates,
              failures, blocked tests, and skipped tests.
            </li>
            <li>
              Used generative AI to accelerate test scenario development,
              automation scripting, and test data creation.
            </li>
            <li>
              Validated cross-platform compatibility across iOS and
              Android versions using BrowserStack.
            </li>
            <li>
              Coordinated release calls and communicated testing status,
              risks, and defects with stakeholders.
            </li>
          </ul>
        </div>

        <div className="experience-role">
          <div className="experience-role-header">
            <div>
              <h4>Quality Assurance Engineer</h4>
              <p className="experience-client">
                Client: Health Care Service Corporation (HCSC)
              </p>
            </div>
            <span>June 2021 – June 2025</span>
          </div>

          <ul>
            <li>
              Developed 500+ Java and Selenium automated test scripts
              using a custom data-driven framework and Excel datasets.
            </li>
            <li>
              Increased automation coverage by 30% and reduced critical
              production defects by 30%.
            </li>
            <li>
              Integrated automated testing with qTest to support BDD
              step management and requirements traceability.
            </li>
            <li>
              Analyzed defects, validated fixes, and supported regression
              testing to improve release quality.
            </li>
            <li>
              Mentored junior QA engineers in automation framework
              usage, assertion design, and debugging.
            </li>
            <li>
              Tracked quality metrics and supported 18 consecutive
              production releases.
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Experience
