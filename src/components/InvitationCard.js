import React from 'react';
import './InvitationCard.css';

export default function InvitationCard() {
  return (
    <div className="invitation-container">
      <div className="invitation-card">
        <div className="card-border"></div>
        <div className="card-content">
          <div className="golden-corner top-left"></div>
          <div className="golden-corner top-right"></div>
          <div className="golden-corner bottom-left"></div>
          <div className="golden-corner bottom-right"></div>
          
          <div className="card-header">
            <div className="ornament">✦</div>
            <h2 className="card-title">Vous êtes cordialement invité(e)</h2>
            <div className="ornament">✦</div>
          </div>
          
          <div className="card-body">
            <div className="event-title">
              <span className="event-line">Cérémonie de</span>
              <span className="event-main">Remise des Diplômes</span>
              <span className="event-line">Promotion 2025</span>
            </div>
            
            <div className="divider">
              <div className="divider-line"></div>
              <span className="divider-icon">🎓</span>
              <div className="divider-line"></div>
            </div>
            
            <div className="event-details">
              <div className="detail-item">
                <span className="detail-icon">📅</span>
                <div className="detail-text">
                  <span className="detail-label">Date</span>
                  <span className="detail-value">Samedi 15 Juin 2025</span>
                </div>
              </div>
              
              <div className="detail-item">
                <span className="detail-icon">🕐</span>
                <div className="detail-text">
                  <span className="detail-label">Heure</span>
                  <span className="detail-value">14h00 - 17h30</span>
                </div>
              </div>
              
              <div className="detail-item">
                <span className="detail-icon">📍</span>
                <div className="detail-text">
                  <span className="detail-label">Lieu</span>
                  <span className="detail-value">Amphithéâtre Principal<br/>ENSA Khouribga</span>
                </div>
              </div>
            </div>
            
            <div className="dress-code">
              <p className="dress-code-text">
                Tenue de cérémonie recommandée
              </p>
            </div>
          </div>
          
          <div className="card-footer">
            <p className="footer-text">
              École Nationale des Sciences Appliquées
            </p>
            <p className="footer-subtext">Khouribga</p>
          </div>
        </div>
        <div className="card-shine"></div>
      </div>
    </div>
  );
}