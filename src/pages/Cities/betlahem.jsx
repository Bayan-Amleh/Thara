
import CityTemplate from "./CityTemplate";

import hero from "../../assets/betlahem-hero.jpg";
import view from "../../assets/betlahem-view.jpg";
import food from "../../assets/betlahem-food.jpg";
import crafts from "../../assets/betlahem-crafts.jpg";
import about from "../../assets/betlahem-about.jpg";


function Betlahem() {
  return (
    <CityTemplate
      cityName="Betlahem"
      arabicName="بيت لحم"
      description="Betlahem is a historic Palestinian city known for its religious significance, cultural heritage, and beautiful architecture."
      heroImage={hero}
        viewImage={view}
        foodImage={food}
        craftsImage={crafts}
        aboutImage={about}
      
      aboutDescription="Betlahem is one of Palestine's most historic cities. It is known for its rich heritage, traditional architecture, religious landmarks, and Palestinian culture."
      features={[
        { title: "Historical Heritage"},
         { title: "Palestinian Culture"},
         { title: "Traditional Architecture" },
      ]}
      experiences={[
        {
          title: "Church of the Nativity",
          description: "Visit one of the most important historical and religious landmarks in Betlahem.",
          image: "/assets/betlahem-experience1.jpg"
        },
        {
          title: "Old City",
          description: "Explore the historic streets, old buildings, and traditional atmosphere of Betlahem.",
          image: "/assets/betlahem-experience2.jpg"
        },
        {
          title: "Manger Square",
          description: "Discover the famous square surrounded by historic landmarks and local shops.",
          image: "/assets/betlahem-experience3.jpg"
        }
      ]}
      products={[
        {
          title: "Olive Wood Crafts",
          description: "Traditional Palestinian handicrafts made from olive wood.",
          image: "/assets/betlahem-product1.jpg"
        },
        {
          title: "Embroidered Products",
          description: "Traditional Palestinian embroidery reflecting local heritage.",
          image: "/assets/betlahem-product2.jpg"
        },
        {
          title: "Betlahem Souvenirs",
          description: "Handmade souvenirs inspired by Betlahem's culture and history.",
          image: "/assets/betlahem-product3.jpg"
        },
      ]}
    />
  );
}

export default Betlahem;