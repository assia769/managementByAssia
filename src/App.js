import React, { useState, useEffect } from 'react';
import './App.css';
import Hero3D from './components/Hero3D';
import InvitationCard from './components/InvitationCard';
import RegistrationForm from './components/RegistrationForm';
import TeamSection from './components/TeamSection';

function App() {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const particlesContainer = document.querySelector('.particles');
    if (particlesContainer) {
      for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.width = Math.random() * 5 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = Math.random() * 10 + 10 + 's';
        particlesContainer.appendChild(particle);
      }
    }
  }, []);

  const scrollToContent = () => {
    setShowContent(true);
    setTimeout(() => {
      document.querySelector('.invitation-section').scrollIntoView({ 
        behavior: 'smooth' 
      });
    }, 100);
  };

  return (
    <div className="app">
      <div className="particles"></div>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-logo">
          <img src="/ensa.png" alt="ENSA Khouribga" className="logo-img" />
        </div>
        <Hero3D />
        <h1 className="hero-title">Cérémonie de Remise des Diplômes</h1>
        <p className="hero-subtitle">Promotion 2025 • ENSA Khouribga</p>
        <div className="hero-date">
          📅 Samedi 15 Juin 2025 • 14h00
        </div>
        <button className="cta-button" onClick={scrollToContent}>
          Découvrir l'invitation
        </button>
      </section>

      {showContent && (
        <>
          <section className="invitation-section">
            <InvitationCard />
          </section>

          <section className="form-section">
            <RegistrationForm />
          </section>

          <TeamSection />
        </>
      )}
    </div>
  );
}

export default App;