const products = [
  { id: 1, title: "Traditional Palestinian Woven Textile", description: "A beautifully handcrafted traditional Palestinian textile.", price: 40 },
  { id: 2, title: "Traditional Palestinian Copper Tray", description: "Handcrafted Copper tray featuring traditional Palestinian patterns", price: 60 },
  { id: 3, title: "Palestinian Musakhan Spice Mix", description: "A traditional blend of Palestinian spices, perfect for authentic Musakhan flavor.", price: 35 },
  { id: 4, title: "Palestinian Makdous", description: "Traditional Palestinian stuffed eggplants filled with walnuts and peppers, preserved in rich olive oil.", price: 45 },
  { id: 5, title: "Natural Palestinian Honey", description: "Pure natural Palestinian honey, known for its rich flavor and authentic taste.", price: 70 },
  { id: 6, title: "Traditional Gazan Embroidered Textile", description: "Handcrafted traditional Palestinian textile featuring beautiful Gazan embroidery patterns.", price: 45 },
  { id: 7, title: "Traditional Olive Oil & Soap Set", description: "A traditional Palestinian set featuring natural olive oil and handmade soap, inspired by local heritage.", price: 150 },
  { id: 8, title: "Traditional Handmade Woven Basket", description: "Handwoven Palestinian basket, crafted with traditional techniques and natural materials.", price: 50 },
  { id: 9, title: "Hebron Handmade Pottery Bowl", description: "Handcrafted pottery bowl from Hebron, featuring traditional designs and beautiful artistic details.", price: 35 },
  { id: 10, title: "Hebron Hand-Blown Glass Vase", description: "A handcrafted Hebron glass vase with vibrant colors and traditional Palestinian designs.", price: 75 },
  { id: 11, title: "Palestinian Tatreez Embroidered Bag", description: "A handmade Palestinian bag with traditional Tatreez embroidery.", price: 45 },
  { id: 12, title: "Palestinian Pomegranate Molasses", description: "Traditional Palestinian pomegranate molasses with a rich, authentic flavor.", price: 50 },
  { id: 13, title: "Olive Wood Nativity Scene", description: "A handcrafted olive wood nativity scene, reflecting traditional Palestinian craftsmanship.", price: 65 },
  { id: 14, title: "Mother-of-Pearl Decorative Box", description: "A beautiful handcrafted decorative box featuring traditional Palestinian mother-of-pearl designs.", price: 45 },
  { id: 15, title: "Traditional Keffiyeh", description: "A traditional Palestinian Keffiyeh, representing heritage and cultural identity.", price: 30 },
  { id: 16, title: "Embroidered Tatreez Purse", description: "A handmade Palestinian purse featuring beautiful traditional Tatreez embroidery.", price: 40 },
  { id: 17, title: "Premium Palestinian Olive Oil", description: "Premium Palestinian olive oil, known for its rich taste and authentic quality.", price: 70 },
  { id: 18, title: "Authentic Nabulsi Knafeh", description: "Authentic Nabulsi Knafeh, a traditional Palestinian dessert with rich flavor and sweet cheese.", price: 20 },
  { id: 19, title: "Traditional Za'atar Blend", description: "A traditional Palestinian za'atar blend, rich in flavor and made with natural herbs.", price: 25 },
  { id: 20, title: "Traditional Woven Straw Tray", description: "A handcrafted Palestinian straw tray, featuring traditional weaving techniques and natural materials.", price: 80 },
  { id: 21, title: "Traditional Copper Lantern", description: "A handcrafted Palestinian copper lantern, featuring traditional designs and intricate details.", price: 75 },
  { id: 22, title: "Traditional Palestinian Silver Jewelry", description: "Traditional Palestinian silver jewelry, handcrafted with beautiful cultural designs and intricate details.", price: 35 },
];

function ProductCard({ product, addToCart }) {
  return (
    <div className="w-48 rounded-lg bg-amber-50 border border-amber-200 p-4">
      <img
        src={`/products/${product.id}.jpeg`} alt={product.title} className="w-full h-auto rounded-lg" />
      <h2 className="font-serif text-base font-bold mt-3 text-stone-800">
        {product.title}
      </h2>
      <p className="font-sans text-sm text-stone-500 mt-1">
        {product.description}
      </p>
      <div className="flex justify-between items-center">
        <span className="font-bold text-amber-800">{product.price}₪</span>
        <button
  onClick={() => addToCart(product)}
  className="bg-amber-800 text-amber-50 px-4 py-2 mt-1 rounded-full hover:bg-stone-700">
    Add to Cart
    </button>
      </div>
    </div>
  );
}

export default function Products({ addToCart }) {
  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-center mt-10 py-2">
        From the Land of Palestine, With Love
      </h1>
      <h3 className="text-center">من أرض فلسطين، بكل حب</h3>
      <input
        type="search"
        placeholder="Search..."
        className="text-thara-dark p-2 rounded-lg m-4 ml-auto block"
      />
          <div className="flex flex-wrap justify-center gap-4 m-10">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}