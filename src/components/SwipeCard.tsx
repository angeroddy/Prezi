// src/components/Card.js
import React from 'react';
import './Card.css';

// Configuration des thématiques avec couleurs
const THEMES = {
  environnement: {
    name: 'Environnement',
    color: '#4CAF50',
    icon: '🌿',
    textColor: '#ffffff'
  },
  education: {
    name: 'Éducation',
    color: '#2196F3',
    icon: '📚',
    textColor: '#ffffff'
  },
  sante: {
    name: 'Santé',
    color: '#F44336',
    icon: '🏥',
    textColor: '#ffffff'
  },
  justice: {
    name: 'Justice',
    color: '#607D8B',
    icon: '⚖️',
    textColor: '#ffffff'
  },
  economie: {
    name: 'Économie',
    color: '#FFEB3B',
    icon: '💰',
    textColor: '#333333'
  },
  international: {
    name: 'International',
    color: '#3F51B5',
    icon: '🌍',
    textColor: '#ffffff'
  },
  culture: {
    name: 'Culture',
    color: '#E91E63',
    icon: '🎭',
    textColor: '#ffffff'
  },
  institutions: {
    name: 'Institutions',
    color: '#FF9800',
    icon: '🏛️',
    textColor: '#ffffff'
  }
};

function SwipeCard({ 
  category,      // 'environnement', 'education', etc.
  title, 
  description, 
  candidate,     // optionnel
  party,         // optionnel
  onSwipe,       // fonction callback pour les swipes
  showActions = true,  // afficher les boutons de swipe
  className = '' 
}) {
  
  // Récupérer le thème ou utiliser un thème par défaut
  const theme = THEMES[category] || {
    name: 'Autre',
    color: '#9E9E9E',
    icon: '📋',
    textColor: '#ffffff'
  };

  // Gérer les actions de swipe
  const handleSwipe = (direction) => {
    if (onSwipe) {
      onSwipe(direction, { category, title, description });
    }
    console.log(`Swipe ${direction} sur: ${title}`);
  };

  // Style dynamique basé sur la thématique
  const cardStyle = {
    backgroundColor: theme.color,
    color: theme.textColor,
    border: `2px solid ${theme.color}`
  };

  const badgeStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.3)'
  };

  return (
    <div 
      className={`dynamic-card ${className}`}
      style={cardStyle}
    >
      {/* Header avec badge thématique */}
      <div className="card-header">
        <span className="theme-badge" style={badgeStyle}>
          {theme.icon} {theme.name}
        </span>
      </div>

      {/* Contenu principal */}
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        
        {description && (
          <p className="card-description">{description}</p>
        )}
        
        {/* Informations candidat/parti (si fournies) */}
        {(candidate || party) && (
          <div className="card-meta">
            {candidate && (
              <div className="candidate-name">
                👤 {candidate}
              </div>
            )}
            {party && (
              <div className="party-name">
                🏛️ {party}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Actions de swipe (optionnelles) */}
      {showActions && (
        <div className="card-actions">
          <button 
            className="action-btn btn-disagree"
            onClick={() => handleSwipe('left')}
            title="Pas d'accord"
          >
            ❌
          </button>
          
          <button 
            className="action-btn btn-neutral"
            onClick={() => handleSwipe('neutral')}
            title="Neutre"
          >
            ➖
          </button>
          
          <button 
            className="action-btn btn-agree"
            onClick={() => handleSwipe('right')}
            title="D'accord"
          >
            ✅
          </button>
        </div>
      )}
    </div>
  );
}

export default SwipeCard;