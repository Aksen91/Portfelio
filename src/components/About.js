import React from 'react';
import './About.css';
import DevOpsIcons from './DevOpsIcons';

const About = () => {

  return (
    <section id="about" className="about">
      <DevOpsIcons />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">
          DevOps Engineer specializing in infrastructure automation, CI/CD, and cloud technologies
        </p>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a DevOps Engineer with over 10 years of experience in IT infrastructure management, system administration, and cloud technologies. Currently working at Ameriabank CJSC, where I design and implement CI/CD pipelines, manage Kubernetes clusters, and automate infrastructure provisioning to ensure high availability and scalability of critical banking systems.
            </p>
            <p>
              My expertise spans the entire DevOps lifecycle - from infrastructure as code and containerization to monitoring, alerting, and incident response. I specialize in building robust, scalable, and secure infrastructure solutions that enable rapid software delivery while maintaining system reliability.
            </p>
            <p>
              I'm passionate about automation, Infrastructure as Code (IaC), and implementing best practices for DevOps workflows. My technical skills include Kubernetes orchestration, Docker containerization, Azure DevOps pipelines, Linux/Windows administration, and comprehensive monitoring solutions using Zabbix and modern observability tools.
            </p>
            <div className="education-section">
              <h4>Education</h4>
              <p><strong>Master's Degree - Information Technology</strong><br/>
              National Polytechnic University of Armenia (2016-2018)</p>
              <p><strong>Bachelor's Degree - Electronic Technology</strong><br/>
              State University of Goris (2008-2012)</p>
            </div>
          </div>
          <div className="about-stats">
            <div className="stat-item">
              <h3>10+</h3>
              <p>Years in IT</p>
            </div>
            <div className="stat-item">
              <h3>5+</h3>
              <p>Years DevOps</p>
            </div>
            <div className="stat-item">
              <h3>500+</h3>
              <p>Servers Managed</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;


