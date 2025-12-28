import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import './TeamSection.css';

// Composant 3D pour chaque membre
function TeamMember3D({ color, position }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.8}>
      <Sphere ref={meshRef} args={[1, 64, 64]} position={position}>
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  );
}

// Canvas 3D d'arrière-plan
function Background3D() {
  return (
    <div className="team-3d-background">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ffd700" />
        
        <TeamMember3D color="#3b82f6" position={[-3, 1, 0]} />
        <TeamMember3D color="#8b5cf6" position={[3, 1, 0]} />
        <TeamMember3D color="#ec4899" position={[-3, -1, 0]} />
        <TeamMember3D color="#fbbf24" position={[3, -1, 0]} />
        
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
}

export default function TeamSection() {
  const teamMembers = [
    {
      name: 'SAIDI EL HASSANI Asmae',
      role: 'Chef de Projet & Cadrage',
      photo: '/photo1.jpg',
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      skills: ['Management', 'Stratégie', 'Leadership']
    },
    {
      name: 'TALEB ALI Ikram',
      role: 'Planification & Coordination',
      photo: '/photo2.jpg',
      color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      skills: ['Planification', 'Organisation', 'Suivi']
    },
    {
      name: 'HOUBBADI Assia',
      role: 'Communication & Design',
      photo: '/photo3.jpg',
      color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      skills: ['Communication', 'Design', 'Marketing']
    },
    {
      name: 'SABRI Oumaima',
      role: 'Exécution & Suivi Qualité',
      photo: '/photo4.jpg',
      color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      skills: ['Exécution', 'Qualité', 'Reporting']
    }
  ];

  return (
    <section className="team-section">
      <Background3D />
      
      <div className="team-content">
        {/* Header */}
        <div className="team-header">
          <div className="header-decoration">
            <div className="decoration-line"></div>
            <span className="decoration-icon">✦</span>
            <div className="decoration-line"></div>
          </div>
          
          <h2 className="team-title">Notre Équipe de Projet</h2>
          <p className="team-subtitle">
            Les étudiantes qui ont réalisé ce projet dans le cadre du module Management de Projet
          </p>
          
          <div className="team-badge">
            <img src="/ensa.png" alt="ENSA Khouribga" className="ensa-logo" />
            <span className="badge-text">ENSA Khouribga</span>
          </div>
        </div>

        {/* Team Grid */}
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div key={index} className="team-card" style={{ '--card-delay': `${index * 0.2}s` }}>
              <div className="card-inner">
                {/* Front de la carte */}
                <div className="card-front">
                  <div className="card-glow" style={{ background: member.color }}></div>
                  
                  <div className="photo-container">
                    <div className="photo-frame">
                      <img 
                        src={member.photo} 
                        alt={member.name}
                        className="member-photo"
                        onError={(e) => {
                          e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23667eea" width="200" height="200"/%3E%3Ctext fill="white" font-size="60" font-weight="bold" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3E' + member.name.charAt(0) + '%3C/text%3E%3C/svg%3E';
                        }}
                      />
                      <div className="photo-overlay"></div>
                    </div>
                  </div>
                  
                  <div className="member-info">
                    <h3 className="member-name">{member.name}</h3>
                    <p className="member-role">{member.role}</p>
                  </div>
                  
                  <div className="card-ornament">
                    <span className="ornament-left">◆</span>
                    <span className="ornament-center">✦</span>
                    <span className="ornament-right">◆</span>
                  </div>
                </div>

                {/* Back de la carte */}
                <div className="card-back" style={{ background: member.color }}>
                  <div className="back-content">
                    <div className="back-icon">🎯</div>
                    <h4 className="back-title">Compétences</h4>
                    <div className="skills-list">
                      {member.skills.map((skill, idx) => (
                        <span key={idx} className="skill-badge">{skill}</span>
                      ))}
                    </div>
                    <div className="back-quote">
                      "Ensemble vers l'excellence"
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer avec matrice RACI */}
        <div className="team-footer">
          <div className="footer-card">
            <h3 className="footer-title">
              <span className="footer-icon">📊</span>
              Matrice RACI du Projet
            </h3>
            <p className="footer-text">
              Chaque membre de l'équipe a contribué selon des rôles définis : 
              <strong> Responsible</strong> (Réalisateur), 
              <strong> Accountable</strong> (Responsable), 
              <strong> Consulted</strong> (Consulté), et 
              <strong> Informed</strong> (Informé).
            </p>
            <div className="footer-highlight">
              Cette organisation illustre les principes clés du management de projet enseignés à l'ENSA Khouribga.
            </div>
          </div>
        </div>

        {/* Encadrement */}
        <div className="supervision-section">
          <div className="supervision-card">
            <div className="supervision-icon">👩‍🏫</div>
            <h4 className="supervision-title">Encadrement Pédagogique</h4>
            <p className="supervision-name">Pr. El Mouhidine Fatima Ezzahra</p>
            <p className="supervision-role">Professeure de Management de Projet</p>
            <div className="supervision-badge">
              <img src="/ensa.png" alt="ENSA" className="supervision-logo" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}