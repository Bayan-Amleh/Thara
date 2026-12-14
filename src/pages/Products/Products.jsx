import useProducts from '../../hooks/useProducts';
import { useState } from 'react';
import { Link } from 'react-router-dom';
function ProductCard({ product, addToCart }) {
  const [added, setAdded] = useState(false);
  return (
    <div className="w-48 rounded-lg bg-amber-50 border border-amber-200 p-4">
  <Link to={`/products/${product.id}`}>
    <img
      src={`/products/${product.id}.jpeg`}
      alt={product.title}
      className="w-full h-auto rounded-lg cursor-pointer"
    />
    <h2 className="font-serif text-base font-bold mt-3 text-stone-800">
      {product.title}
    </h2>
    <p className="font-sans text-sm text-stone-500 mt-1">
      {product.description}
    </p>
  </Link>

  <div className="flex justify-between items-center">
    <span className="font-bold text-amber-800">{product.price}₪</span>
    <button
      onClick={() => {
        addToCart(product);
        setAdded(true);
      }}
      className="bg-amber-800 text-amber-50 px-4 py-2 mt-1 rounded-full hover:bg-stone-700"
    >
      Add to Cart
    </button>
  </div>

  {added && (
    <p className="text-green-700 text-xs">
      Added to Cart!
    </p>
  )}
</div>
  );
}

export default function Products({ addToCart }) {
  const [search, setSearch] = useState("");
  const products = useProducts();
  const filteredProducts = products.filter((product) =>
  product.title.toLowerCase().includes(search.toLowerCase())
);
  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-center mt-10 py-2">
        From the Land of Palestine, With Love
      </h1>
      <h3 className="text-center">من أرض فلسطين، بكل حب</h3>
      <input
        type="search"
        placeholder="Search..."
        className="text-thara-dark border border-white-900 p-2 rounded-lg m-4 ml-auto block" value={search} onChange={(e) => setSearch(e.target.value)}
      />
          <div className="flex flex-wrap justify-center gap-4 m-10">
      {filteredProducts.length > 0 ? (
  filteredProducts.map((product) => (
    <ProductCard
      key={product.id}
      product={product}
      addToCart={addToCart}
    />
  ))
) : (
  <p className="text-stone-500 text-lg text-center w-full">
    No products found.
  </p>
)}
      </div>
    </div>
  );
}