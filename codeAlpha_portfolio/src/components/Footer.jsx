function Footer() {
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer py-5 bg-black">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4 col-md-6">
            <h5 className="fw-bold mb-3">
              <span className="text-danger">{"<"}</span>
              Portfolio
              <span className="text-danger">{"/>"}</span>
            </h5>
            <p className="text-muted">
              Building modern, responsive web applications with passion and precision.
            </p>
            <div className="social-links d-flex gap-3 mt-3">
              <a href="#" className="text-white">
                <i className="bi bi-linkedin fs-5"></i>
              </a>
              <a href="#" className="text-white">
                <i className="bi bi-github fs-5"></i>
              </a>
              <a href="#" className="text-white">
                <i className="bi bi-twitter fs-5"></i>
              </a>
              <a href="#" className="text-white">
                <i className="bi bi-briefcase fs-5"></i>
              </a>
            </div>
          </div>
          <div className="col-lg-2 col-md-6">
            <h6 className="fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#home" onClick={() => scrollToSection('home')} className="text-muted text-decoration-none">
                  Home
                </a>
              </li>
              <li className="mb-2">
                <a href="#about" onClick={() => scrollToSection('about')} className="text-muted text-decoration-none">
                  About
                </a>
              </li>
              <li className="mb-2">
                <a href="#skills" onClick={() => scrollToSection('skills')} className="text-muted text-decoration-none">
                  Skills
                </a>
              </li>
              <li className="mb-2">
                <a href="#projects" onClick={() => scrollToSection('projects')} className="text-muted text-decoration-none">
                  Projects
                </a>
              </li>
            </ul>
          </div>
          <div className="col-lg-3 col-md-6">
            <h6 className="fw-bold mb-3">Services</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#services" className="text-muted text-decoration-none">
                  Web Development
                </a>
              </li>
              <li className="mb-2">
                <a href="#services" className="text-muted text-decoration-none">
                  UI Design
                </a>
              </li>
              <li className="mb-2">
                <a href="#services" className="text-muted text-decoration-none">
                  React Apps
                </a>
              </li>
              <li className="mb-2">
                <a href="#services" className="text-muted text-decoration-none">
                  Maintenance
                </a>
              </li>
            </ul>
          </div>
          <div className="col-lg-3 col-md-6">
            <h6 className="fw-bold mb-3">Contact</h6>
            <ul className="list-unstyled text-muted">
              <li className="mb-2">
                <i className="bi bi-envelope-fill text-danger me-2"></i>
               alisajawal733@gmail.com
              </li>
              <li className="mb-2">
                <i className="bi bi-phone-fill text-danger me-2"></i>
                +92 3086865940
              </li>
              <li className="mb-2">
                <i className="bi bi-geo-alt-fill text-danger me-2"></i>
                Lahore, Pakistan
              </li>
            </ul>
          </div>
        </div>
        <hr className="my-4 border-secondary" />
        <div className="text-center text-muted">
          <p className="mb-0">
            &copy; {new Date().getFullYear()} Sehar Arif. All rights reserved. Built with React.js & Bootstrap 5
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
