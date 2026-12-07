
import CityTemplate from "./CityTemplate";

function Betlahem() {
  return (
    <CityTemplate
      cityName="Betlahem"
      arabicName="بيت لحم"
      description="Betlahem is a historic Palestinian city known for its religious significance, cultural heritage, and beautiful architecture."
      heroImage="/assets/betlahem-hero.jpg"
      viewImage="/assets/betlahem-view.jpg"
      foodImage="/assets/betlahem-food.jpg"
      craftsImage="/assets/betlahem-crafts.jpg"
      aboutImage="/assets/betlahem-about.jpg"
      aboutDescription="Betlahem is one of Palestine's most historic cities. It is known for its rich heritage, traditional architecture, religious landmarks, and Palestinian culture."
      features={[
        {
          title: "Historical Heritage",
          description: "Betlahem is rich in history, ancient landmarks, and cultural traditions."
        },
        {
          title: "Palestinian Culture",
          description: "The city preserves Palestinian customs, traditional crafts, and local identity."
        },
        {
          title: "Traditional Architecture",
          description: "Betlahem is known for its historic stone buildings and beautiful architectural character."
        }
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
        }
      ]}
    />
  );
}

export default Betlahem;