import './App.css'

function App() {
  return (
    <div>

      {/* Navbar */}
      <nav className="navbar">
        <h2>🎃 Zahwa Portfolio</h2>

        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero */}
      <section className="hero">
        <h1>Hi I'm Zahwa 👻</h1>
        <p>Front End Developer | React Learner</p>

        <img
          src="https://i.imgur.com/4AiXzf8.jpeg"
          alt="profile"
        />
      </section>

      {/* About */}
      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          Saya adalah mahasiswa yang tertarik pada web development
          dan suka membuat website interaktif menggunakan React JS.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="section">
        <h2>My Skills</h2>

        <div className="skills">
          <div>HTML</div>
          <div>CSS</div>
          <div>JavaScript</div>
          <div>React JS</div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <h2>My Projects</h2>

        <div className="project-card">
          <h3>Halloween Website</h3>
          <p>Website bertema halloween menggunakan React.</p>
        </div>

        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>Website portfolio pribadi untuk menampilkan karya.</p>
        </div>
      </section>

      {/* Certificate */}
      <section className="section">
        <h2>Certificates</h2>
        <p>Belum ada sertifikat.</p>
      </section>

      {/* Contact */}
      <section id="contact" className="section">
        <h2>Contact Me</h2>

        <a
          href="mailto:emailkamu@gmail.com"
          target="_blank"
          rel="noreferrer"
        >
          Send Email
        </a>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 Zahwa Halloween Portfolio 🎃</p>
      </footer>

    </div>
  )
}

export default App