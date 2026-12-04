
import CityTemplate from "./CityTemplate";
import "./betlahem.css";

function Bethlehem() {
return (
<CityTemplate
cityName="Bethlehem"
arabicName="بيت لحم"
description="Bethlehem is a historic Palestinian city known for its religious significance, cultural heritage, and beautiful architecture."

        viewImage="/assets/bethlehem-view.jpg"
        foodImage="/assets/bethlehem-food.jpg"
        craftsImage="/assets/bethlehem-crafts.jpg"

        aboutImage="/assets/bethlehem-about.jpg"
        aboutDescription="Bethlehem is one of Palestine's most historic cities. It is known for its rich heritage, traditional architecture, religious landmarks, and Palestinian culture."

        features={[
            {
                title: "Historical Heritage",
                description: "Bethlehem is rich in history, ancient landmarks, and cultural traditions."
            },
            {
                title: "Palestinian Culture",
                description: "The city preserves Palestinian customs, traditional crafts, and local identity."
            },
            {
                title: "Traditional Architecture",
                description: "Bethlehem is known for its historic stone buildings and beautiful architectural character."
            }
        ]}

        experiences={[
            {
                title: "Church of the Nativity",
                description: "Visit one of the most important historical and religious landmarks in Bethlehem.",
                image: "/assets/bethlehem-experience1.jpg"
            },
            {
                title: "Old City",
                description: "Explore the historic streets, old buildings, and traditional atmosphere of Bethlehem.",
                image: "/assets/bethlehem-experience2.jpg"
            },
            {
                title: "Manger Square",
                description: "Discover the famous square surrounded by historic landmarks and local shops.",
                image: "/assets/bethlehem-experience3.jpg"
            }
        ]}

        products={[
            {
                title: "Olive Wood Crafts",
                description: "Traditional Palestinian handicrafts made from olive wood.",
                image: "/assets/bethlehem-product1.jpg"
            },
            {
                title: "Embroidered Products",
                description: "Traditional Palestinian embroidery reflecting local heritage.",
                image: "/assets/bethlehem-product2.jpg"
            },
            {
                title: "Bethlehem Souvenirs",
                description: "Handmade souvenirs inspired by Bethlehem's culture and history.",
                image: "/assets/bethlehem-product3.jpg"
            }
        ]}
    />
);
}

export default Bethlehem;