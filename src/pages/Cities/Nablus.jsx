import CityTemplate from "./CityTemplate";

import hero from "../../assets/nablus-hero.jpg";
import view from "../../assets/nablus-old-city.jpg";
import food from "../../assets/nablus-knafeh.jpg";
import crafts from "../../assets/nablus-embroidery.jpg";
import about from "../../assets/nablus-about.jpg";

import experience1 from "../../assets/nablus-old-city.jpg";
import experience2 from "../../assets/nablus-mount-gerizim.jpg";
import experience3 from "../../assets/nablus-jacobs-well.jpg";
import experience4 from "../../assets/nablus-soap.jpg";

import product1 from "../../assets/nablus-soap.jpg";
import product2 from "../../assets/nablus-knafeh.jpg";
import product3 from "../../assets/nablus-olive-oil.jpg";
import product4 from "../../assets/nablus-embroidery.jpg";

function Nablus({ addToCart }) {
  return (
    <CityTemplate
      cityName="Nablus"
      cityId="nablus"
      addToCart={addToCart}
      arabicName="نابلس"
      description="known for its ancient architecture, rich cultural heritage, traditional markets, and famous Palestinian cuisine."
      heroImage={hero}
      viewImage={view}
      foodImage={food}
      craftsImage={crafts}
      aboutImage={about}
      aboutDescription="Nablus is known for its historic Old City, traditional soap factories, olive oil, and famous Nabulsi knafeh. Its ancient streets, local crafts, and rich traditions make it one of Palestine's most remarkable cities."
      features={[
        { title: "Ancient Heritage" },
        { title: "Olive Oil & Soap" },
        { title: "Traditional Markets" },
      ]}
      experiences={[
        {
          title: "Explore the Old City",
          description: "Discover historic streets, traditional markets, and beautiful old architecture.",
          image: experience1,
        },
        {
          title: "Visit Mount Gerizim",
          description: "Enjoy beautiful views overlooking Nablus and discover its historical significance.",
          image: experience2,
        },
        {
          title: "Discover Jacob's Well",
          description: "Visit one of the city's important religious and historical landmarks.",
          image: experience3,
        },
        {
          title: "Explore Traditional Soap Factories",
          description: "Learn about the traditional production of famous Nabulsi olive oil soap.",
          image: experience4,
        },
      ]}
   
    />
  );
}

export default Nablus;