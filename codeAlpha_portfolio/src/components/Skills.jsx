function Skills() {
  const skills = [
    { name: 'React.js', icon: 'bi-filetype-jsx', level: 95 },
    { name: 'JavaScript', icon: 'bi-filetype-js', level: 90 },
    { name: 'HTML5', icon: 'bi-filetype-html', level: 95 },
    { name: 'CSS3', icon: 'bi-filetype-css', level: 90 },
    { name: 'Bootstrap', icon: 'bi-bootstrap-fill', level: 88 },
    { name: 'Firebase', icon: 'bi-database-fill', level: 85 },
    { name: 'Git', icon: 'bi-git', level: 87 },
    { name: 'Responsive Design', icon: 'bi-phone', level: 92 }
  ];

  return (
    <section id="skills" className="py-5 bg-dark">
      <div className="container py-5">
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="display-5 fw-bold mb-3">
            My <span className="text-danger">Skills</span>
          </h2>
          <p className="lead">Technologies and tools I work with</p>
        </div>
        <div className="row g-4">
          {skills.map((skill, index) => (
            <div key={index} className="col-lg-3 col-md-4 col-sm-6" data-aos="fade-up" data-aos-delay={index * 100}>
              <div className="skill-card p-4 rounded text-center h-100">
                <i className={`bi ${skill.icon} fs-1 text-danger mb-3 d-block`}></i>
                <h5 className="fw-bold mb-3">{skill.name}</h5>
                <div className="progress" style={{ height: '8px' }}>
                  <div
                    className="progress-bar bg-danger"
                    role="progressbar"
                    style={{ width: `${skill.level}%` }}
                    aria-valuenow={skill.level}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  ></div>
                </div>
                <small className="text-muted mt-2 d-block">{skill.level}%</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
