import React, { useState } from 'react';
import './Contact.css';
import { LinkedInIcon, GitHubIcon, EmailIcon, PhoneIcon } from './SocialIcons';

const Contact = () => {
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
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const socialLinks = [
    { name: 'GitHub', Icon: GitHubIcon, url: 'https://github.com/Aksen91', color: '#333' },
    { name: 'LinkedIn', Icon: LinkedInIcon, url: 'https://www.linkedin.com/in/aksen-poghosyan-09821a128', color: '#0077b5' },
    { name: 'Email', Icon: EmailIcon, url: 'mailto:akspoghosyan@gmail.com', color: '#ea4335' },
    { name: 'Phone', Icon: PhoneIcon, url: 'tel:+37455733737', color: '#2563eb' },
    { name: 'Location', text: 'Yerevan, Armenia' }
  ];

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">
          I'm always open to discussing new projects and opportunities
        </p>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Let's Connect</h3>
            <p>
              Whether you have a project in mind, want to collaborate, or just want to say hello, I'd love to hear from you!
            </p>
            <div className="social-links">
              {socialLinks.map((social, index) => {
                if (social.text) {
                  return (
                    <div key={index} className="social-link">
                      <span className="social-icon">📍</span>
                      <span>{social.name}: {social.text}</span>
                    </div>
                  );
                }
                const IconComponent = social.Icon;
                return (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    style={{ backgroundColor: social.color ? `${social.color}15` : 'transparent' }}
                  >
                    <IconComponent className="social-icon-svg" style={{ fill: social.color || 'white' }} />
                    <span>{social.name}</span>
                  </a>
                );
              })}
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <textarea
                name="message"
                placeholder="Your Message"
                rows="6"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;


