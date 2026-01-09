import React from 'react';
import './DevOpsIcons.css';

const DevOpsIcons = () => {
  const icons = [
    { name: 'Kubernetes', icon: '☸️', delay: 0 },
    { name: 'Docker', icon: '🐳', delay: 0.2 },
    { name: 'CI/CD', icon: '🚀', delay: 0.4 },
    { name: 'Git', icon: '📦', delay: 0.6 },
    { name: 'Linux', icon: '🐧', delay: 0.8 },
    { name: 'Cloud', icon: '☁️', delay: 1.0 },
  ];

  return (
    <div className="devops-icons-container">
      {icons.map((item, index) => (
        <div
          key={index}
          className="devops-icon"
          style={{ animationDelay: `${item.delay}s` }}
          title={item.name}
        >
          <span className="devops-icon-emoji">{item.icon}</span>
          <span className="devops-icon-name">{item.name}</span>
        </div>
      ))}
    </div>
  );
};

export default DevOpsIcons;

