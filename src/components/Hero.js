import React from 'react';
import './Hero.css';
import { LinkedInIcon, GitHubIcon, EmailIcon } from './SocialIcons';
import DevOpsIcons from './DevOpsIcons';

const Hero = () => {

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const socialLinks = [
    { name: 'LinkedIn', Icon: LinkedInIcon, url: 'https://www.linkedin.com/in/aksen-poghosyan-09821a128', color: '#0077b5' },
    { name: 'GitHub', Icon: GitHubIcon, url: 'https://github.com/Aksen91', color: '#333' },
    { name: 'Email', Icon: EmailIcon, url: 'mailto:akspoghosyan@gmail.com', color: '#ea4335' },
  ];

  return (
    <section id="hero" className="hero">
      <div className="hero-left">
        <DevOpsIcons />
        <div className="hero-content-left">
          <h1 className="hero-title">
            Hi ! I'm <span className="highlight">Aksen Poghosyan</span>
          </h1>
          <p className="hero-description">
            I automate infrastructure, orchestrate containers, and build CI/CD pipelines. 
            Or you could call me a DevOps Engineer.
          </p>
          <div className="hero-social">
            {socialLinks.map((social, index) => {
              const IconComponent = social.Icon;
              return (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-link"
                  style={{ backgroundColor: social.color }}
                  aria-label={social.name}
                >
                  <IconComponent className="social-icon-svg" />
                </a>
              );
            })}
          </div>
          <div className="hero-buttons">
            <a 
              href="#contact" 
              className="btn btn-primary"
              onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
            >
              CONTACT ME
            </a>
            <a 
              href="#projects" 
              className="btn btn-secondary"
              onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}
            >
              SEE MY WORK
            </a>
          </div>
        </div>
      </div>
      <div className="hero-right">
        <div className="hero-illustration">
          <svg viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Background circle window */}
            <circle cx="250" cy="150" r="120" fill="none" stroke="#0ea5e9" strokeWidth="4" opacity="0.3"/>
            <line x1="250" y1="30" x2="250" y2="270" stroke="#0ea5e9" strokeWidth="2" opacity="0.3"/>
            <line x1="130" y1="150" x2="370" y2="150" stroke="#0ea5e9" strokeWidth="2" opacity="0.3"/>
            
            {/* Buildings in background */}
            <rect x="150" y="80" width="25" height="50" fill="#0ea5e9" opacity="0.2"/>
            <rect x="180" y="70" width="25" height="60" fill="#0ea5e9" opacity="0.2"/>
            <rect x="295" y="75" width="25" height="55" fill="#0ea5e9" opacity="0.2"/>
            <rect x="325" y="65" width="25" height="65" fill="#0ea5e9" opacity="0.2"/>
            
            {/* Desk */}
            <path d="M 80 320 Q 80 300 100 300 L 400 300 Q 420 300 420 320 L 420 340 Q 420 360 400 360 L 100 360 Q 80 360 80 340 Z" fill="#E5E7EB"/>
            
            {/* Monitor */}
            <rect x="120" y="220" width="100" height="75" rx="8" fill="#2563eb"/>
            <rect x="125" y="225" width="90" height="65" rx="4" fill="#ffffff"/>
            <rect x="130" y="230" width="80" height="55" rx="2" fill="#F3F4F6"/>
            <rect x="165" y="295" width="10" height="5" rx="2" fill="#2563eb"/>
            
            {/* Person */}
            <circle cx="280" cy="250" r="30" fill="#1a1a1a"/>
            <rect x="250" y="280" width="60" height="80" rx="8" fill="#1a1a1a"/>
            <rect x="245" y="280" width="70" height="40" rx="8" fill="#ffffff"/>
            <rect x="255" y="285" width="50" height="30" rx="4" fill="#2563eb"/>
            
            {/* Device in hands */}
            <rect x="300" y="290" width="25" height="35" rx="4" fill="#1a1a1a"/>
            <rect x="302" y="292" width="21" height="31" rx="2" fill="#ffffff"/>
            
            {/* Chair */}
            <rect x="340" y="320" width="60" height="70" rx="8" fill="#2563eb"/>
            <circle cx="370" cy="320" r="25" fill="#2563eb"/>
            <rect x="345" y="325" width="50" height="5" rx="2" fill="#1d4ed8"/>
            
            {/* Plant */}
            <circle cx="380" cy="330" r="18" fill="#10b981"/>
            <rect x="375" y="330" width="10" height="25" fill="#059669"/>
            <circle cx="385" cy="325" r="12" fill="#34d399"/>
            
            {/* Decorative elements */}
            <circle cx="90" cy="280" r="8" fill="#2563eb" opacity="0.3"/>
            <circle cx="430" cy="290" r="6" fill="#0ea5e9" opacity="0.3"/>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;


