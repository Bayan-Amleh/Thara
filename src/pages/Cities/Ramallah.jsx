import CityTemplate from "./CityTemplate";

import hero from "../../assets/ramallah-hero.jpg";
import view from "../../assets/ramallah-view.jpg";
import food from "../../assets/ramallah-food.jpg";
import crafts from "../../assets/ramallah-crafts.jpg";
import about from "../../assets/ramallah-about.jpg";

import experience1 from "../../assets/ramallah-yasser-arafat-museum.jpg";
import experience2 from "../../assets/ramallah-dar-zahran.jpg";
import experience3 from "../../assets/ramallah-ein-qinya.jpg";
import experience4 from "../../assets/ramallah-mahmoud-darwish.jpg";

function Ramallah({ addToCart,onAddToTrip }) {
  return (
    <CityTemplate
      cityName="Ramallah"
      cityId="ramallah"
      addToCart={addToCart}
       onAddToTrip={onAddToTrip}
      arabicName="رام الله"
      description="known for its vibrant atmosphere, cultural events, beautiful landscapes, and rich Palestinian traditions."
      heroImage={hero}
      viewImage={view}
      foodImage={food}
      craftsImage={crafts}
      aboutImage={about}
      aboutDescription="Ramallah is known for its lively cultural scene, historic landmarks, traditional markets, and beautiful surrounding hills. Its combination of heritage, local crafts, and modern life makes it a distinctive Palestinian city."
      features={[
        { title: "Cultural Heritage" },
        { title: "Beautiful Landscapes" },
        { title: "Local Traditions" },
      ]}
      experiences={[
        {
          title: "Visit Yasser Arafat Museum",
          description: "Discover the history and legacy of an important figure in Palestinian history.",
          image: experience1,
        },
        {
          title: "Explore the Old City",
          description: "Walk through traditional streets and discover the city's historic character.",
          image: experience2,
        },
        {
          title: "Visit Ein Qiniya",
          description: "Enjoy the natural landscapes and peaceful surroundings near Ramallah.",
          image: experience3,
        },
        {
          title: "Discover Birzeit",
          description: "Explore the historic village and its traditional Palestinian architecture.",
          image: experience4,
        },
      ]}
     
    />
  );
}

export default Ramallah;