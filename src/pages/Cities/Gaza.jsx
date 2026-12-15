import CityTemplate from "./CityTemplate";

import hero from "../../assets/gaza-hero.jpg";
import view from "../../assets/gaza-hero.jpg";
import food from "../../assets/nablus-knafeh.jpg";
import crafts from "../../assets/gaza-embroidery.jpg";
import about from "../../assets/gaza-about.jpg";

import experience1 from "../../assets/gaza-old-city.jpg";
import experience2 from "../../assets/gaza-great-omari-mosque.jpg";
import experience3 from "../../assets/gaza-qasr-al-basha.jpg";
import experience4 from "../../assets/gaza-beach.jpg";

function Gaza({ addToCart,onAddToTrip }) {
  return (
    <CityTemplate
      cityName="Gaza"
      cityId="gaza"
      addToCart={addToCart}
     onAddToTrip={onAddToTrip}
      arabicName="غزة"
      description="known for its long history, beautiful Mediterranean coast, rich cultural heritage, and traditional Palestinian markets."
      heroImage={hero}
      viewImage={view}
      foodImage={food}
      craftsImage={crafts}
      aboutImage={about}
      aboutDescription="Gaza is known for its ancient history, Mediterranean coastline, traditional markets, and rich Palestinian culture. Its historic landmarks, local crafts, and distinctive cuisine reflect the city's unique heritage."
      features={[
        { title: "Ancient Heritage" },
        { title: "Mediterranean Coast" },
        { title: "Traditional Cuisine" },
      ]}
      experiences={[
        {
          title: "Explore the Old City",
          description: "Discover historic streets, traditional markets, and the architectural heritage of Gaza.",
          image: experience1,
        },
        {
          title: "Visit the Great Omari Mosque",
          description: "Explore one of Gaza's most important historical and religious landmarks.",
          image: experience2,
        },
        {
          title: "Discover Qasr al-Basha",
          description: "Learn about the history of this remarkable historic palace and museum.",
          image: experience3,
        },
        {
          title: "Enjoy Gaza Beach",
          description: "Experience the Mediterranean coastline and the beautiful sea views.",
          image: experience4,
        },
      ]}
    
    />
  );
}

export default Gaza;