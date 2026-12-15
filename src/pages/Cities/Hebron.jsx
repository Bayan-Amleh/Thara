import CityTemplate from "./CityTemplate";

import hero from "../../assets/Hebron-hero.jpg";
import view from "../../assets/Hebron-view.jpg";
import food from "../../assets/Hebron-food.jpg";
import crafts from "../../assets/Hebron-crafts.jpg";
import about from "../../assets/Hebron-about.jpg";

import ibrahimi from "../../assets/Hebron-ibrahimi.jpg";
import oldCity from "../../assets/Hebron-old-city.jpg";
import glass from "../../assets/Hebron-glass.jpg";
import pottery from "../../assets/Hebron-pottery.jpg";

function Hebron({ addToCart,onAddToTrip }) {
  return (
    <CityTemplate
      cityName="Hebron"
      cityId="hebron"
      addToCart={addToCart}
       onAddToTrip={onAddToTrip}
      arabicName="الخليل"
      description="Discover Hebron, one of Palestine's oldest cities, known for its rich history, traditional markets, beautiful architecture, and handmade crafts."
      heroImage={hero}
      viewImage={view}
      foodImage={food}
      craftsImage={crafts}
      aboutImage={about}
      aboutDescription="Hebron is a historic Palestinian city located in the southern West Bank. It is famous for its Old City, traditional stone architecture, and the Ibrahimi Mosque. The city is also well known for its handmade glass, pottery, ceramics, and delicious grape products. Hebron preserves a rich cultural heritage that reflects the traditions and identity of Palestine."
      features={[
        { title: "Rich History" },
        { title: "Traditional Crafts" },
        { title: "Famous Grapes" },
      ]}
      experiences={[
        {
          title: "Ibrahimi Mosque",
          description: "Visit one of Hebron's most important historical landmarks, known for its religious and cultural significance.",
          image: ibrahimi,
        },
        {
          title: "Hebron Old City",
          description: "Explore the narrow stone streets, traditional markets, and beautiful historical buildings of the Old City.",
          image: oldCity,
        },
        {
          title: "Glass Making Workshop",
          description: "Discover Hebron's famous glass industry and learn about the traditional art of handmade glass making.",
          image: glass,
        },
        {
          title: "Traditional Pottery",
          description: "Explore the traditional pottery and ceramics of Hebron, known for their colorful patterns and handmade designs.",
          image: pottery,
        },
      ]}
    />
  );
}

export default Hebron;