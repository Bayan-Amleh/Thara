
import CityTemplate from "./CityTemplate";

import hero from "../../assets/jenin-hero.jpg";
import view from "../../assets/jenin-view.jpg";
import food from "../../assets/jenin-food.jpg";
import crafts from "../../assets/jenin-crafts.jpg";
import about from "../../assets/jenin-about.jpg";

import experience1 from "../../assets/jenin-exp1.jpg";
import experience2 from "../../assets/jenin-exp2.jpg";
import experience3 from "../../assets/jenin-exp3.jpg";
import experience4 from "../../assets/jenin-exp4.jpg";

function Jenin() {
return (
<CityTemplate
cityName="Jenin"
arabicName="جنين"
description="A beautiful Palestinian city known for its fertile agricultural lands, olive groves, rich cultural heritage, and warm local traditions."

  heroImage={hero}
  viewImage={view}
  foodImage={food}
  craftsImage={crafts}
  aboutImage={about}

  aboutDescription="Jenin is a historic Palestinian city surrounded by fertile plains and olive groves. Known for its agricultural traditions, welcoming community, and cultural heritage, the city reflects the beauty and resilience of Palestinian life."

  features={[
    { title: "Agricultural Heritage" },
    { title: "Olive Groves" },
    { title: "Local Traditions" },
  ]}

  experiences={[
    {
      title: "Explore Jenin Old City",
      image: experience1,
      description: "Discover traditional streets, local shops, and the authentic atmosphere of Jenin."
    },
    {
      title: "Visit Burqin Church",
      image: experience2,
      description: "Explore the historic church of Burqin and discover an important part of the region's heritage."
    },
    {
      title: "Discover The Freedom Theatre",
      image: experience3,
      description: "Experience the artistic and cultural spirit of Jenin through its local theatre."
    },
    {
      title: "Enjoy Marj Ibn Amer",
      image: experience4,
      description: "Admire the beautiful agricultural plains and natural landscapes surrounding Jenin."
    }
  ]}

  products={[
    {
      title: "Jenin Olive Oil",
      image: "/assets/Jenin-product1.jpg",
      description: "Traditional Palestinian olive oil produced from local olive groves.",
    
    },
    {
      title: "Olive Oil Soap",
      image: "/assets/Jenin-product2.jpg",
      description: "Traditional handmade soap inspired by Palestinian olive oil heritage.",
    
    },
    {
      title: "Palestinian Embroidery",
      image: "/assets/Jenin-product3.jpg",
      description: "Traditional embroidered pieces reflecting Palestinian identity and craftsmanship.",
      
    },
    {
      title: "Local Honey",
      image: "/assets/Jenin-product4.jpg",
      description: "Natural honey representing the agricultural richness of the Jenin region.",
    
    }
  ]}
/>
);
}

export default Jenin;