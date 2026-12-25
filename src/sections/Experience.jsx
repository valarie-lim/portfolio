  import "./Experience.css";
  import experienceData from "../data/experience.json";
  
  function Experience() {
    return (
      <section id="experience">
        <div className="container">
          <h3>Career &amp; Practical Work</h3>
          <h2>Experience</h2>
          <hr />
          <p>
            Hands-on full-stack engineering, freelance e-commerce setup, independent builds, and commercial operations.
          </p>
  
          <div className="experience-grid">
            {experienceData.map((item) => (
              <article className="experience-card" key={item.id}>
                <div className="card-header">
                  <div>
                    <h3>{item.role}</h3>
                    <p className="company-line">{item.company}</p>
                  </div>
                  <span className="period-badge">{item.period}</span>
                </div>
  
                <div className="card-body">
                  <div className="left-column">
                    <h4>{item.type}</h4>
                    <p>{item.desc}</p>
  
                    <h4>Tech &amp; Focus</h4>
                    <div className="tech-stack-pill">
                      {item.stack.map((tech, index) => (
                        <span key={index}>{tech}</span>
                      ))}
                    </div>
  
                    <h4>What I Built & Shipped</h4>
                    <ul>
                      {item.highlights.map((highlight, index) => (
                        <li key={index}>{highlight}</li>
                      ))}
                    </ul>
  
                    {(item.demo || item.github) && (
                      <div className="btn-container">
                        {item.demo && (
                          <a
                            href={item.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-primary"
                          >
                            Live Link
                          </a>
                        )}
                        {item.github && (
                          <a
                            href={item.github}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-secondary"
                          >
                            GitHub
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }
  
  export default Experience;