function About() {
  return (
    <section id="about" className="py-5">
      <div className="container py-5">
        <div className="row align-items-center">
          <div className="col-lg-5 mb-4 mb-lg-0" data-aos="fade-right">
            <div className="about-image-wrapper">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSX-5Q977sJ2U1j9Nuvk9SvUNyRqFPXjDmnMQ&s"
                alt="Profile"
                className="img-fluid rounded-circle shadow-lg"
              />
            </div>
          </div>
          <div className="col-lg-7" data-aos="fade-left">
            <h2 className="display-5 fw-bold mb-4">
              About <span className="text-danger">Me</span>
            </h2>
            <p className="lead mb-4">
              I'm a passionate Frontend Developer specializing in building exceptional digital experiences with React.js and modern web technologies.
            </p>
            <p className="mb-4">
              With years of experience in web development, I focus on creating clean, scalable, and user-friendly applications. My expertise lies in transforming complex problems into simple, beautiful, and intuitive designs.
            </p>
            <div className="row g-4 mt-3">
              <div className="col-md-6">
                <div className="highlight-box p-3 rounded">
                  <i className="bi bi-award-fill text-danger fs-3 mb-2 d-block"></i>
                  <h5 className="fw-bold">Experience</h5>
                  <p className="mb-0">2+ Years in Web Development</p>
                </div>
              </div>
              <div className="col-md-6">
                <div className="highlight-box p-3 rounded">
                  <i className="bi bi-code-slash text-danger fs-3 mb-2 d-block"></i>
                  <h5 className="fw-bold">Projects</h5>
                  <p className="mb-0">35+ Completed Projects</p>
                </div>
              </div>
              <div className="col-md-6">
                <div className="highlight-box p-3 rounded">
                  <i className="bi bi-people-fill text-danger fs-3 mb-2 d-block"></i>
                  <h5 className="fw-bold">Clients</h5>
                  <p className="mb-0">100+ Satisfied Clients</p>
                </div>
              </div>
              <div className="col-md-6">
                <div className="highlight-box p-3 rounded">
                  <i className="bi bi-star-fill text-danger fs-3 mb-2 d-block"></i>
                  <h5 className="fw-bold">Quality</h5>
                  <p className="mb-0">Clean & Scalable Code</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
