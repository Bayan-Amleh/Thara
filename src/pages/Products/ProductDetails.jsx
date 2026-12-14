
import useProducts from '../../hooks/useProducts';
import { useParams } from 'react-router-dom';

export default function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const products = useProducts();
const product = products.find((item) => item.id == id);

  if (!product) {
    return <p>Loading product...</p>;
  }

  return (
    <div className="bg-[#F3EBDD] min-h-screen py-16 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        <div className="bg-white rounded-2xl p-6">
          <img
            src={`/products/${product.id}.jpeg`}
            alt={product.title}
            className="w-full h-[450px] object-contain rounded-xl"
          />
        </div>

        <div className="space-y-6">
          <p className="text-[#C9993F] uppercase tracking-widest text-sm">
            Palestinian Heritage Collection
          </p>

          <h1 className="font-serif text-4xl font-bold text-[#1C1F17]">
            {product.title}
          </h1>

          <p className="text-[#555] leading-8 text-lg">
            {product.description}
          </p>

          <p className="text-3xl font-bold text-[#2F4A3A]">
            ₪{product.price}
          </p>

          <button
            onClick={() => addToCart(product)}
            className="bg-[#2F4A3A] text-white px-10 py-4 rounded-full hover:bg-[#253B2E] transition"
          >
            Add to Cart
          </button>

          <p className="text-sm text-stone-500">
            A piece of Palestine, made with love.
          </p>
        </div>

      </div>
    </div>
  );
}
