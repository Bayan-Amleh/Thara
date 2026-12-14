
import CityTemplate from "./CityTemplate";

import hero from "../../assets/jerusalem-hero.jpg";
import view from "../../assets/jerusalem-view.jpg";
import food from "../../assets/jerusalem-food.jpg";
import crafts from "../../assets/jerusalem-crafts.jpg";
import about from "../../assets/jerusalem-about.jpg";

import experience1 from "../../assets/jerusalem-exp1.jpg";
import experience2 from "../../assets/jerusalem-exp2.jpg";
import experience3 from "../../assets/jerusalem-exp3.jpg";
import experience4 from "../../assets/jerusalem-exp4.jpg";
function Jerusalem() {
  return (
    <CityTemplate
      cityName="Jerusalem"
      arabicName="القدس"
      description="for its ancient architecture, rich cultural heritage, religious landmarks, and vibrant traditional markets."
      heroImage={hero}
        viewImage={view}
        foodImage={food}
        craftsImage={crafts}
        aboutImage={about}
      aboutDescription="Jerusalem is known for its ancient stone streets, traditional architecture, historic landmarks, and vibrant Palestinian heritage. Its old markets, local crafts, and timeless atmosphere make it one of Palestine,s most remarkable cities."
      features={[
        
         {title: "Ancient Heritage"},
         { title: "Sacred Landmarks"},
         {title: "Traditional Markets"},
          
      ]}
      experiences={[
        {
          title: "Explore Al-Aqsa Mosque",
          description: "Discover the beauty and spiritual significance of Al-Aqsa Mosque and its historic surroundings.",
          image: experience1
        },
        {
          title: "Walk Through the Old City",
          description: "Wander through ancient stone alleys, historic gates, and traditional Palestinian markets.",
          image: experience2
        },
        {
          title: "Visita Mount of Olives",
          description: "Enjoy breathtaking views overlooking Jerusalem’s historic Old City.",
          image: experience3
        },
        {
        title: "Discover the Tower of David",
          description: "Explore Jerusalem’s historic citadel and discover stories from the city’s past.",
          image: experience4
        },
      ]}
      products={[
        {
          title: "Jerusalem K3aik",
          description: "Traditional Palestinian handicrafts made from olive wood.",
          image: "/assets/Jerusalem-product1.jpg"
        },
        {
          title: "Palestinian Embroidery",
          description: "Traditional Palestinian embroidery reflecting local heritage.",
          image: "/assets/Jerusalem-product2.jpg"
        },
        {
          title: "Olive Wood Crafts",
          description: "Handmade souvenirs inspired by Jerusalem's culture and history.",
          image: "/assets/Jerusalem-product3.jpg"
        },
         {
          title: "Traditional Spices",
          description: "Handmade souvenirs inspired by Jerusalem's culture and history.",
          image: "/assets/Jerusalem-product4.jpg"
        },
      ]}
    />
  );
}

export default Jerusalem;