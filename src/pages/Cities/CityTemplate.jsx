import "./style.css";
function SideCard({ image, title }) {
return (
<div className="side-card">
<img src={image} alt={title} />
<p>{title}</p>
</div>
);
}

function CityHero({
cityName,
arabicName,
description,
viewImage,
foodImage,
craftsImage
}) {
return (
<section className="city-hero">

  <div className="hero-content">
    <p className="eyebrow">EXPLORE THE CITY OF</p>

    <h1>
      {cityName}
      <span>{arabicName}</span>
    </h1>

    <p className="city-description">
      {description}
    </p>

    <div className="hero-buttons">
      <a href="#" className="btn-primary">
        Explore Tourism →
      </a>

      <a href="#" className="btn-secondary">
        Shop Local Products →
      </a>
    </div>
  </div>

  <div className="hero-sidebar">
    <SideCard
      image={viewImage}
      title="City Views"
    />

    <SideCard
      image={foodImage}
      title="Local Cuisine"
    />

    <SideCard
      image={craftsImage}
      title="Traditional Crafts"
    />
  </div>

</section>
);
}

function AboutCity({ cityName, image, description }) {
return (
<section className="about-city">

  <div className="about-image">
    <img src={image} alt={cityName} />
  </div>

  <div className="about-content">
    <p>DISCOVER THE CITY</p>

    <h2>About {cityName}</h2>

    <p>{description}</p>

    <a href="#">Discover More</a>
  </div>

</section>
);
}

function CityFeature({ title, description }) {
return (
<div className="feature-card">
<h3>{title}</h3>
<p>{description}</p>
</div>
);
}

function CityFeatures({ features }) {
return (
<section className="city-features">

  <CityFeature
    title={features[0].title}
    description={features[0].description}
  />

  <CityFeature
    title={features[1].title}
    description={features[1].description}
  />

  <CityFeature
    title={features[2].title}
    description={features[2].description}
  />

</section>
);
}

function ExperienceCard({ title, image, description }) {
return (
<div className="experience-card">

  <img src={image} alt={title} />

  <div className="experience-content">
    <h3>{title}</h3>

    <p>{description}</p>

    <a href="#">Discover More →</a>
  </div>

</div>
);
}

function TopExperiences({ experiences }) {
return (
<section className="top-experiences">

  <div className="section-heading">
    <p>EXPLORE</p>

    <h2>Top Experiences</h2>

    <p>Discover the best experiences in the city.</p>
  </div>

  <ExperienceCard
    title={experiences[0].title}
    image={experiences[0].image}
    description={experiences[0].description}
  />

  <ExperienceCard
    title={experiences[1].title}
    image={experiences[1].image}
    description={experiences[1].description}
  />

  <ExperienceCard
    title={experiences[2].title}
    image={experiences[2].image}
    description={experiences[2].description}
  />

</section>
);
}

function ProductCard({ title, image, description }) {
return (
<div className="product-card">

  <img src={image} alt={title} />

  <div className="product-content">
    <h3>{title}</h3>

    <p>{description}</p>

    <a href="#">Discover Product →</a>
  </div>

</div>
);
}

function LocalProducts({ products }) {
return (
<section className="local-products">

  <div className="section-heading">
    <p>MADE WITH LOCAL HERITAGE</p>

    <h2>Local Products</h2>

    <p>Discover local products and crafts.</p>
  </div>

  <ProductCard
    title={products[0].title}
    image={products[0].image}
    description={products[0].description}
  />

  <ProductCard
    title={products[1].title}
    image={products[1].image}
    description={products[1].description}
  />

  <ProductCard
    title={products[2].title}
    image={products[2].image}
    description={products[2].description}
  />

</section>
);
}

function Footer() {
return (
<footer className="site-footer">
<h2>THARA</h2>
<p>Every City Holds a Story</p>
</footer>
);
}
export default function CityTemplate({
  cityName = "City Name",
  arabicName = "اسم المدينة",
  description = "City description",
  viewImage = "",
  foodImage = "",
  craftsImage = "",
  aboutImage = "",
  aboutDescription = "About the city",
  features = [
    { title: "Feature 1", description: "Feature description" },
    { title: "Feature 2", description: "Feature description" },
    { title: "Feature 3", description: "Feature description" }
  ],
  experiences = [
    { title: "Experience 1", image: "", description: "Experience description" },
    { title: "Experience 2", image: "", description: "Experience description" },
    { title: "Experience 3", image: "", description: "Experience description" }
  ],
  products = [
    { title: "Product 1", image: "", description: "Product description" },
    { title: "Product 2", image: "", description: "Product description" },
    { title: "Product 3", image: "", description: "Product description" }
  ]
}) {

return (
<>
<main>

    <CityHero
      cityName={cityName}
      arabicName={arabicName}
      description={description}
      viewImage={viewImage}
      foodImage={foodImage}
      craftsImage={craftsImage}
    />

    <AboutCity
      cityName={cityName}
      image={aboutImage}
      description={aboutDescription}
    />

    <CityFeatures
      features={features}
    />

    <TopExperiences
      experiences={experiences}
    />

    <LocalProducts
      products={products}
    />

  </main>

  <Footer />
</>
);
}