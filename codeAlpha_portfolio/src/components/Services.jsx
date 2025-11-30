function Services() {
  const services = [
    {
      icon: 'bi-code-square',
      title: 'Web Development',
      description: 'Building responsive and scalable web applications using modern technologies like React.js, JavaScript, and Bootstrap.'
    },
    {
      icon: 'bi-phone',
      title: 'Responsive UI Design',
      description: 'Creating beautiful, mobile-first interfaces that provide seamless user experiences across all devices.'
    },
    {
      icon: 'bi-puzzle',
      title: 'React App Development',
      description: 'Developing single-page applications with React.js, featuring dynamic routing, state management, and API integration.'
    },
    {
      icon: 'bi-tools',
      title: 'Website Maintenance',
      description: 'Providing ongoing support, updates, and optimization to keep your website running smoothly and efficiently.'
    }
  ];

  return (
    <section id="services" className="py-5 bg-dark">
      <div className="container py-5">
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="display-5 fw-bold mb-3">
            My <span className="text-danger">Services</span>
          </h2>
          <p className="lead">What I offer to help your business grow</p>
        </div>
        <div className="row g-4">
          {services.map((service, index) => (
            <div key={index} className="col-lg-6 col-md-6" data-aos="fade-up" data-aos-delay={index * 100}>
              <div className="service-card p-4 rounded h-100">
                <div className="service-icon mb-4">
                  <i className={`bi ${service.icon} fs-1 text-danger`}></i>
                </div>
                <h4 className="fw-bold mb-3">{service.title}</h4>
                <p className="text-muted mb-0">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
