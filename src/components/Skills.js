import React from 'react';
import './Skills.css';
import DevOpsIcons from './DevOpsIcons';

const Skills = () => {
  const skillCategories = [
    {
      title: 'DevOps & Cloud',
      skills: [
        { name: 'Kubernetes (K8s)', level: 85 },
        { name: 'Docker', level: 90 },
        { name: 'CI/CD Pipelines', level: 88 },
        { name: 'Azure DevOps', level: 85 },
        { name: 'Infrastructure as Code', level: 80 },
      ]
    },
    {
      title: 'System Administration',
      skills: [
        { name: 'Linux Administration', level: 90 },
        { name: 'Windows Server', level: 90 },
        { name: 'Active Directory', level: 88 },
        { name: 'Shell Scripting', level: 85 },
        { name: 'PowerShell', level: 82 },
      ]
    },
    {
      title: 'Monitoring & Automation',
      skills: [
        { name: 'Zabbix', level: 85 },
        { name: 'Cacti', level: 80 },
        { name: 'Git/GitHub', level: 90 },
        { name: 'Ansible', level: 75 },
        { name: 'Terraform', level: 70 },
      ]
    }
  ];

  return (
    <section id="skills" className="skills">
      <DevOpsIcons />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <h2 className="section-title">Skills</h2>
        <p className="section-subtitle">
          Technologies and tools I work with
        </p>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3 className="category-title">{category.title}</h3>
              <div className="skill-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-progress" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;


