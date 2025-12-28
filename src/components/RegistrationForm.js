import React, { useState } from 'react';
import './RegistrationForm.css';

export default function RegistrationForm() {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    filiere: '',
    accompagnants: '0'
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Données du formulaire:', formData);
    setSubmitted(true);
    
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        nom: '',
        prenom: '',
        email: '',
        telephone: '',
        filiere: '',
        accompagnants: '0'
      });
    }, 3000);
  };

  return (
    <div className="form-container">
      <div className="form-wrapper">
        <div className="form-header">
          <div className="form-icon">🎓</div>
          <h2 className="form-title">Inscription à la Cérémonie</h2>
          <p className="form-subtitle">Confirmez votre présence en remplissant ce formulaire</p>
        </div>

        {submitted ? (
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h3>Inscription Confirmée !</h3>
            <p>Nous avons bien reçu votre inscription. À bientôt !</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="registration-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="nom">Nom *</label>
                <input
                  type="text"
                  id="nom"
                  name="nom"
                  value={formData.nom}
                  onChange={handleChange}
                  required
                  placeholder="Votre nom"
                />
              </div>

              <div className="form-group">
                <label htmlFor="prenom">Prénom *</label>
                <input
                  type="text"
                  id="prenom"
                  name="prenom"
                  value={formData.prenom}
                  onChange={handleChange}
                  required
                  placeholder="Votre prénom"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="votre.email@example.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="telephone">Téléphone *</label>
              <input
                type="tel"
                id="telephone"
                name="telephone"
                value={formData.telephone}
                onChange={handleChange}
                required
                placeholder="+212 6XX XXX XXX"
              />
            </div>

            <div className="form-group">
              <label htmlFor="filiere">Filière *</label>
              <select
                id="filiere"
                name="filiere"
                value={formData.filiere}
                onChange={handleChange}
                required
              >
                <option value="">Sélectionnez votre filière</option>
                <option value="GI">Génie Informatique</option>
                <option value="GM">Génie Mécanique</option>
                <option value="GE">Génie Électrique</option>
                <option value="GC">Génie Civil</option>
                <option value="GI">Génie Industriel</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="accompagnants">Nombre d'accompagnants</label>
              <select
                id="accompagnants"
                name="accompagnants"
                value={formData.accompagnants}
                onChange={handleChange}
              >
                <option value="0">0</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
              </select>
            </div>

            <button type="submit" className="submit-button">
              <span className="button-text">Confirmer mon inscription</span>
              <span className="button-icon">→</span>
            </button>

            <p className="form-note">
              * Champs obligatoires
            </p>
          </form>
        )}
      </div>
    </div>
  );
}