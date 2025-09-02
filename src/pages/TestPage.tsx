// src/pages/TestPage.js
import SwipeCard from '../components/SwipeCard';

// Données de test
const testProposal = {
  id: 1,
  title: "Améliorer l'éducation",
  description: "Construire plus d'écoles primaires dans toutes les régions",
  candidate: "Alassane Ouattara",
  theme: "Education"
};

function TestPage() {
  const handleSwipe = (direction) => {
    console.log("Swipe:", direction);
  };

  return (
    <div >

      
      {/* Tester votre SwipeCard ici */}
      <div style={{ marginBottom: '40px' }}>
     
        <SwipeCard 
          proposal={testProposal}
          onSwipe={handleSwipe}
        />
      </div>

      {/* Vous pouvez tester d'autres composants */}
      <div style={{ marginBottom: '40px' }}>
        <h2>Autres tests...</h2>
      </div>
    </div>
  );
}

export default TestPage;