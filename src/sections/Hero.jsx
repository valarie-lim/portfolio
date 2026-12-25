import myImg from "/assets/valarie-portfolio.webp";
import "./Hero.css";

function Hero() {
  return (
    <section id="#">
      <div className="hero-container">
        <div className="hero-left">
          <img src={myImg} alt="valarie lim avatar" />
        </div>
        <div className="hero-right">
          <h1>
            Hello, I'm <br />
            <span>Valarie Lim</span>
          </h1>
          <h2>Junior Full-Stack Developer</h2>
          <p>
          Full-stack developer nearing graduation with hands-on experience building, maintaining, and deploying production web applications using React, Node.js, Express.js, JavaScript, and SQL. Experienced in RESTful APIs, role-based access control, third-party API integrations (Gemini & Telegram), and live POS system maintenance. Currently seeking a full-time Junior Full-Stack Developer role, available from 18 January 2027.
          </p>
          <div className="btn-container">
            <a href="#projects" className="btn btn-secondary">
              View Projects
            </a>
            <a
              href="https://github.com/valarie-lim/portfolio/raw/main/valarie-lim-CV.pdf"
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
              download
            >
              Download Resume/CV
            </a>
          </div>

          <ul className="social-links">
            <li>
              <a href="https://github.com/valarie-lim" target="_blank" rel="noopener noreferrer">
                <i className="ri-github-fill"></i>
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/valarielyh" target="_blank" rel="noopener noreferrer">
                <i className="ri-linkedin-fill"></i>
              </a>
            </li>
            <li>
              <a href="mailto:vallimyh92@gmail.com">
                <i className="ri-mail-fill"></i>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Hero;
