import { useState } from "react";
import Carousel from "./Carousel/Carousel";
import RecipesCarousel from "./RecipesCarousel/RecipesCarousel";
import GenericCarousel from "./GenericCarousel/GenericCarousel";

const images = [
  "https://placehold.co/800x450/4f46e5/ffffff?text=1",
  "https://placehold.co/800x450/0ea5e9/ffffff?text=2",
  "https://placehold.co/800x450/10b981/ffffff?text=3",
  "https://placehold.co/800x450/f59e0b/ffffff?text=4",
];

function App() {
  const [showRecipes, setShowRecipes] = useState(true);

  return (
    <div>
      <Carousel images={images} intervalSeconds={3} />

      <GenericCarousel intervalSeconds={4}>
        <div className="slide-text">שלום וברוכים הבאים</div>
        <div className="slide-text alt">שקופית טקסט שנייה</div>
        <img
          src="https://placehold.co/800x450/10b981/ffffff?text=3"
          alt="תמונה"
        />
      </GenericCarousel>

      <div style={{ textAlign: "center", margin: "16px 0" }}>
        <button onClick={() => setShowRecipes((prev) => !prev)}>
          {showRecipes ? "הסתר קרוסלת מתכונים" : "הצג קרוסלת מתכונים"}        
        </button>
      </div>
      
      {showRecipes && <RecipesCarousel />}
    </div>
  );
}

export default App;