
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

import glassProduct from "../../assets/Hebron-glass-product.jpg";
import ceramics from "../../assets/Hebron-ceramics.jpg";
import dibs from "../../assets/Hebron-dibs.jpg";
import grapes from "../../assets/Hebron-grapes.jpg";

function Hebron() {
  return (
    <CityTemplate
      cityName="Hebron"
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
          image: ibrahimi
        },
        {
          title: "Hebron Old City",
          description: "Explore the narrow stone streets, traditional markets, and beautiful historical buildings of the Old City.",
          image: oldCity
        },
        {
          title: "Glass Making Workshop",
          description: "Discover Hebron's famous glass industry and learn about the traditional art of handmade glass making.",
          image: glass
        },
        {
          title: "Traditional Pottery",
          description: "Explore the traditional pottery and ceramics of Hebron, known for their colorful patterns and handmade designs.",
          image: pottery
        },
      ]}
      products={[
        {
          title: "Hebron Glass",
          description: "Beautiful handmade glass products created using traditional glassblowing techniques.",
          image: glassProduct,
          price: "Local Product"
        },
        {
          title: "Hebron Ceramics",
          description: "Traditional handmade ceramic plates and pottery decorated with colorful Palestinian patterns.",
          image: ceramics,
          price: "Local Product"
        },
        {
          title: "Grape Molasses (Dibs)",
          description: "A traditional Palestinian product made from fresh grapes through a slow cooking process.",
          image: dibs,
          price: "Local Product"
        },
        {
          title: "Hebron Grapes",
          description: "Fresh grapes grown in the hills of Hebron, famous for their quality and delicious taste.",
          image: grapes,
          price: "Local Product"
        },
      ]}
    />
  );
}

export default Hebron;