import { useState } from "react";
import { Link } from "react-router-dom";
import useProducts from "../../hooks/useProducts";

function SideCard({ image, title }) {
  return (
    <div className="relative w-full h-30 overflow-hidden rounded-xl">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover opacity-90"
      />

      <div className="absolute inset-0 bg-linear-to-t from-black/65 via-black/10 to-transparent"></div>

      <p className="absolute bottom-3 left-3.5 z-10 text-[#F3EBDD] text-[15px] font-semibold tracking-wide">
        {title}
      </p>
    </div>
  );
}

function CityHero({
  cityName,
  arabicName,
  description,
  heroImage,
  viewImage,
  foodImage,
  craftsImage
}) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_230px] gap-5 p-5 bg-[#F3EBDD]">
      <div
        className="relative flex flex-col justify-center min-h-107.5 p-8.75 md:p-11.25 overflow-hidden rounded-2xl bg-cover bg-center"
        style={{
          backgroundImage: `
            linear-gradient(to top, rgba(243,235,221,0.98) 0%, rgba(243,235,221,0.65) 22%, rgba(243,235,221,0) 60%),
            linear-gradient(rgba(28,31,23,0.22), rgba(28,31,23,0.22)),
            url(${heroImage})
          `
        }}
      >
        <p className="text-[13px] font-semibold tracking-[3px] text-[#F3EBDD] mb-3">
          EXPLORE THE CITY OF
        </p>

        <h1 className="font-(--font-heading) text-[52px] md:text-[64px] font-semibold leading-none text-white flex items-baseline gap-4">
          {cityName}
          <span className="text-[30px] text-[#C9993F]">{arabicName}</span>
        </h1>

        <p className="max-w-142.5 my-5 text-[15px] leading-[1.8] text-[#F3EBDD]">
          {description}
        </p>

        <div className="flex flex-wrap gap-3 mt-2.5">
          <a
            href="#top-experiences"
            className="inline-block px-5.5 py-3 rounded-full text-white bg-[#2F4A3A] text-[14px] font-semibold hover:opacity-90"
          >
            Explore Tourism →
          </a>

          <a
            href="#local-products"
            className="inline-block px-5.5 py-3 rounded-full border border-white text-white text-[14px] font-semibold hover:bg-white/20"
          >
            Shop Local Products →
          </a>
        </div>
      </div>

      <div className="flex flex-col gap-3 justify-center">
        <SideCard image={viewImage} title="City Views" />
        <SideCard image={foodImage} title="Local Cuisine" />
        <SideCard image={craftsImage} title="Traditional Crafts" />
      </div>
    </section>
  );
}

function AboutCity({ cityName, image, description }) {
  return (
    <section className="flex flex-col md:flex-row justify-between items-center gap-4 p-10 bg-[#F3EBDD]">
      <div className="w-full md:w-[50%]">
        <div className="rounded-xl border-4 border-white p-2">
          <img
            src={image}
            alt={cityName}
            className="w-full h-87.5 object-cover rounded-lg"
          />
        </div>
      </div>

      <div className="w-full md:w-[45%] mt-5 md:mt-0">
        <h2 className="font-(--font-heading) text-[15px] md:text-[15px] text-[#C9993F] my-3.75">
          About {cityName}
        </h2>

        <h3 className="font-(--font-heading) text-[38px] md:text-[44px] leading-tight mb-3.75">
          A City of Faith, History & Timeless Beauty
        </h3>

        <p className="text-[15px] leading-[1.8] mb-3.75">{description}</p>
      </div>
    </section>
  );
}

function CityFeature({ title, icon, featured }) {
  return (
    <div
      className={`flex-1 flex items-center justify-center gap-3 min-h-21.25 px-3 py-4 rounded-xl ${
        featured ? "bg-[#F3EBDD] border border-[#F3EBDD]" : "bg-[#E5DCCB]"
      }`}
    >
      <span className="text-[#1C1F17] text-xl">{icon}</span>
      <h3 className="text-sm md:text-base font-medium text-[#1C1F17] text-center">
        {title}
      </h3>
    </div>
  );
}

function CityFeatures({ features }) {
  return (
    <section className="px-10 pb-10 bg-[#F3EBDD]">
      <div className="flex flex-col md:flex-row items-center gap-1 p-2 rounded-2xl bg-[#E5DCCB]">
        <CityFeature title={features[0].title} icon="✦" />
        <CityFeature title={features[1].title} icon="✦" featured={true} />
        <CityFeature title={features[2].title} icon="✦" />
      </div>
    </section>
  );
}

function ExperienceCard({ title, image, description }) {
  const [isImageOpen, setIsImageOpen] = useState(false);

  return (
    <>
      <div className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm">
        <button
          type="button"
          onClick={() => setIsImageOpen(true)}
          className="w-full h-57.5 overflow-hidden cursor-zoom-in"
        >
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </button>

        <div className="flex flex-col flex-1 p-5">
          <h3 className="font-[var(--font-heading)] text-[27px] font-semibold text-[#1C1F17] mb-2">
            {title}
          </h3>

          <p className="text-[14px] leading-[1.8] text-gray-500 mb-4">
            {description}
          </p>
        </div>
      </div>

      {isImageOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-5"
          onClick={() => setIsImageOpen(false)}
        >
          <button
            type="button"
            onClick={() => setIsImageOpen(false)}
            className="absolute top-5 right-6 text-white text-4xl"
          >
            ×
          </button>

          <img
            src={image}
            alt={title}
            className="max-w-full max-h-[85vh] object-contain rounded-xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}

function TopExperiences({ experiences, cityName }) {
  return (
    <section id="top-experiences" className="p-7.5 bg-[#F3EBDD]">
      <div className="text-left mb-8">
        <h2 className="font-[var(--font-heading)] text-[48px] md:text-[58px] font-bold text-[#1C1F17] leading-tight">
          Top Experiences in {cityName}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {experiences.map((experience, index) => (
          <ExperienceCard
            key={index}
            title={experience.title}
            image={experience.image}
            description={experience.description}
          />
        ))}
      </div>
    </section>
  );
}

function ProductCard({ product, addToCart }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart?.(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm">
      <Link to={`/products/${product.id}`} className="block">
        <div className="w-full h-57.5 overflow-hidden">
          <img
            src={`/products/${product.id}.jpeg`}
            alt={product.title}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>

        <div className="p-5 pb-0">
          <h3 className="font-[var(--font-heading)] text-[27px] font-semibold text-[#1C1F17] mb-2">
            {product.title}
          </h3>

          <p className="text-[14px] leading-[1.8] text-gray-500 mb-4">
            {product.description}
          </p>
        </div>
      </Link>

      <div className="flex items-center justify-between mt-auto p-5 pt-0">
        <p className="text-[#C9993F] text-[17px] font-semibold">
          ₪ {product.price}
        </p>

        <button
          type="button"
          onClick={handleAdd}
          className="rounded-full bg-[#2F4A3A] px-4 py-2 text-[13px] font-semibold text-white transition hover:opacity-90 active:scale-95"
        >
          {added ? "Added ✓" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

function LocalProducts({ products, cityName, addToCart, onAddToTrip }) {
  const [added, setAdded] = useState(false);

  const handleAddToTrip = () => {
    onAddToTrip?.(cityName);
    setAdded(true);
  };
  
  return (
    <section id="local-products" className="p-7.5 bg-[#F3EBDD]">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
        <h2 className="font-[var(--font-heading)] text-[48px] md:text-[58px] font-bold text-[#1C1F17] leading-tight">
          Local Products in {cityName}
        </h2>

        <Link
          to="/products"
          className="text-[#C9993F] text-[15px] font-semibold hover:underline transition-all"
        >
          View All Products →
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>

      <div className="mt-10 rounded-4xl bg-[#1C1F17] px-5 py-7 md:py-8 text-center max-w-275 mx-auto">
        <h2 className="font-[var(--font-heading)] text-[34px] md:text-[46px] font-semibold text-[#F3EBDD] mb-7">
          More than a destination ... It's a story
        </h2>

    <div className="flex flex-wrap justify-center gap-4">
<button
  type="button"
  onClick={handleAddToTrip}
  className="inline-block rounded-full bg-[#C9993F] px-7 py-3 text-[14px] font-semibold text-[#1C1F17] transition-all duration-200 hover:brightness-110 active:scale-95"
>
  {added ? "Added ✓" : `Add ${cityName} To My Trip`}
</button>

  <Link
    to="/cities"
    className="inline-block rounded-full border border-[#F3EBDD] px-7 py-3 text-[14px] font-semibold text-[#F3EBDD] transition-all duration-200 hover:bg-[#F3EBDD] hover:text-[#1C1F17] active:scale-95"
  >
    Explore All Cities
  </Link>
</div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="text-center p-7.5 bg-[#1C1F17] text-white">
      <h2 className="text-[30px] mb-2.5">THARA</h2>
      <p>Every City Holds a Story</p>
    </footer>
  );
}

export default function CityTemplate({
  cityId,
  cityName = "City Name",
  arabicName = "اسم المدينة",
  onAddToTrip,
  addToCart,
  description = "City description",
  heroImage = "",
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
  ]
}) {
  const allProducts = useProducts();

  const sharedProductIds = [5, 7, 15, 17, 19];

  const cityProducts = allProducts.filter(
    (product) =>
      product.city === cityId || sharedProductIds.includes(product.id)
  );

  return (
    <div className="min-h-screen font-sans text-base leading-normal bg-[#F3EBDD] text-[#1C1F17]">
      <main>
        <CityHero
          cityName={cityName}
          arabicName={arabicName}
          description={description}
          heroImage={heroImage}
          viewImage={viewImage}
          foodImage={foodImage}
          craftsImage={craftsImage}
        />

        <AboutCity
          cityName={cityName}
          image={aboutImage}
          description={aboutDescription}
        />

        <CityFeatures features={features} />

        <TopExperiences experiences={experiences} cityName={cityName} />

        <LocalProducts
          products={cityProducts}
          cityName={cityName}
          addToCart={addToCart}
          onAddToTrip={onAddToTrip}
        />
        
      </main>

      <Footer />
    </div>
  );
}