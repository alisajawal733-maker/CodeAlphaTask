import { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-5">
      <div className="container py-5">
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="display-5 fw-bold mb-3">
            Get In <span className="text-danger">Touch</span>
          </h2>
          <p className="lead">Let's work together on your next project</p>
        </div>
        <div className="row g-4">
          <div className="col-lg-6" data-aos="fade-right">
            <div className="contact-info">
              <h4 className="fw-bold mb-4">Contact Information</h4>
              <div className="mb-4">
                <div className="d-flex align-items-center mb-3">
                  <i className="bi bi-envelope-fill text-danger fs-4 me-3"></i>
                  <div>
                    <h6 className="fw-bold mb-1">Email</h6>
                    <p className="mb-0 text-muted">alisajawal733@gmail.com</p>
                  </div>
                </div>
                <div className="d-flex align-items-center mb-3">
                  <i className="bi bi-phone-fill text-danger fs-4 me-3"></i>
                  <div>
                    <h6 className="fw-bold mb-1">Phone</h6>
                    <p className="mb-0 text-muted">+92 3086865940</p>
                  </div>
                </div>
                <div className="d-flex align-items-center mb-4">
                  <i className="bi bi-geo-alt-fill text-danger fs-4 me-3"></i>
                  <div>
                    <h6 className="fw-bold mb-1">Location</h6>
                    <p className="mb-0 text-muted">Lahore,Pakistan</p>
                  </div>
                </div>
              </div>
              <h5 className="fw-bold mb-3">Connect With Me</h5>
              <div className="social-links d-flex gap-3">
                <a href="#" className="social-icon">
                  <i className="bi bi-linkedin fs-3"></i>
                </a>
                <a href="#" className="social-icon">
                  <i className="bi bi-github fs-3"></i>
                </a>
                <a href="#" className="social-icon">
                  <i className="bi bi-twitter fs-3"></i>
                </a>
                <a href="#" className="social-icon">
                  <i className="bi bi-briefcase fs-3"></i>
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-6" data-aos="fade-left">
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="mb-4">
                <label htmlFor="name" className="form-label fw-bold">Name</label>
                <input
                  type="text"
                  className="form-control form-control-lg"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your Name"
                />
              </div>
              <div className="mb-4">
                <label htmlFor="email" className="form-label fw-bold">Email</label>
                <input
                  type="email"
                  className="form-control form-control-lg"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your.email@example.com"
                />
              </div>
              <div className="mb-4">
                <label htmlFor="message" className="form-label fw-bold">Message</label>
                <textarea
                  className="form-control form-control-lg"
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Your message here..."
                ></textarea>
              </div>
              <button type="submit" className="btn btn-danger btn-lg w-100">
                <i className="bi bi-send-fill me-2"></i>
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
