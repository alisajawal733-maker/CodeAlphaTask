function Hero() {
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="row align-items-center min-vh-100">
          <div className="col-lg-8 mx-auto text-center" data-aos="fade-up">
            <h1 className="display-3 fw-bold mb-3">
              Hi, I'm <span className="text-danger">SEHAR ARIF</span>
            </h1>
            <h2 className="display-6 mb-4">Frontend Developer</h2>
            <p className="lead mb-5">
              Crafting beautiful, responsive web experiences with React.js and modern web technologies
            </p>
            <div className="d-flex gap-3 justify-content-center flex-wrap">
              <button
                className="btn btn-danger btn-lg px-5 py-3"
                onClick={() => scrollToSection('contact')}
              >
                <i className="bi bi-envelope-fill me-2"></i>
                Hire Me
              </button>
              <button
                className="btn btn-outline-light btn-lg px-5 py-3"
                onClick={() => scrollToSection('projects')}
              >
                <i className="bi bi-briefcase-fill me-2"></i>
                View Projects
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
