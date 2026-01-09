import React from 'react';
import './Projects.css';
import DevOpsIcons from './DevOpsIcons';

const Projects = () => {
  const projects = [
    {
      title: 'Multi-Environment CI/CD Pipeline',
      description: 'Designed and implemented end-to-end CI/CD pipelines for microservices architecture using Azure DevOps. Automated build, test, and deployment processes across dev, staging, and production environments. Reduced deployment time from 2 hours to 15 minutes.',
      technologies: ['Azure DevOps', 'Docker', 'Kubernetes', 'YAML', 'Git'],
      image: '🚀',
      link: '#',
      github: '#'
    },
    {
      title: 'Kubernetes Production Cluster',
      description: 'Architected and deployed highly available Kubernetes clusters for production workloads. Implemented auto-scaling, resource quotas, network policies, and monitoring. Achieved 99.9% uptime with automated failover capabilities.',
      technologies: ['Kubernetes', 'Helm', 'Prometheus', 'Grafana', 'Linux'],
      image: '☸️',
      link: '#',
      github: '#'
    },
    {
      title: 'Infrastructure as Code (IaC)',
      description: 'Migrated infrastructure to Infrastructure as Code using Terraform and Ansible. Automated provisioning of cloud resources, reducing manual configuration errors by 95% and enabling rapid environment replication.',
      technologies: ['Terraform', 'Ansible', 'Cloud', 'IaC', 'Automation'],
      image: '🏗️',
      link: '#',
      github: '#'
    },
    {
      title: 'Enterprise Monitoring & Alerting',
      description: 'Implemented comprehensive monitoring solution using Zabbix and Cacti for 500+ servers. Created custom dashboards, automated alerting rules, and integrated with incident management systems. Reduced MTTR by 60%.',
      technologies: ['Zabbix', 'Cacti', 'Grafana', 'Alerting', 'Linux'],
      image: '📊',
      link: '#',
      github: '#'
    },
    {
      title: 'Container Registry & Security',
      description: 'Set up private Docker registry with vulnerability scanning and automated security policies. Implemented image signing, access controls, and automated security updates. Ensured compliance with security standards.',
      technologies: ['Docker', 'Registry', 'Security', 'Scanning', 'CI/CD'],
      image: '🐳',
      link: '#',
      github: '#'
    },
    {
      title: 'Active Directory & Automation',
      description: 'Automated Active Directory operations using PowerShell scripts and Group Policy management. Streamlined user provisioning, deprovisioning, and access management. Reduced manual tasks by 80% and improved security compliance.',
      technologies: ['Active Directory', 'PowerShell', 'Windows Server', 'Automation', 'Scripting'],
      image: '🔐',
      link: '#',
      github: '#'
    }
  ];

  return (
    <section id="projects" className="projects">
      <DevOpsIcons />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <h2 className="section-title">My Work & Projects</h2>
        <p className="section-subtitle">
          Infrastructure, automation, and DevOps solutions I've implemented
        </p>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image">
                <div className="project-icon">{project.image}</div>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-technologies">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  {project.link !== '#' && (
                    <a href={project.link} className="project-link" target="_blank" rel="noopener noreferrer">
                      Documentation
                    </a>
                  )}
                  <a href={project.github} className="project-link" target="_blank" rel="noopener noreferrer">
                    {project.github !== '#' ? 'GitHub' : 'View Details'}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;


