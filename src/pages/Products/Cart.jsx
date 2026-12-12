const items = [
  { name: "Olive Oil", price: 75, qty: 1, image: "/products/1.jpeg" },
  { name: "Nabulsi Soap", price: 20, qty: 2, image: "/products/2.jpeg" },
  { name: "Keffiyeh Scarf", price: 50, qty: 1, image: "/products/3.jpeg" },
];

function CartItem({ item }) {
  return (
    <div className="flex items-center gap-5 rounded-xl border bg-white p-5">
      <img src={item.image} alt={item.name} className="h-24 w-24 rounded-lg " />

      <div className="flex-1">
        <h3 className="text-2xl font-semibold">{item.name}</h3>
        <p className="text-gray-500">₪{item.price}</p>
      </div>

      <div className="flex items-center gap-4 rounded-full border px-4 py-1">
        <button>-</button>
        <span>{item.qty}</span>
        <button>+</button>
      </div>

      <p className="w-20 text-right text-xl font-semibold">₪{item.price * item.qty}</p>

      <button className="text-gray-400">✕</button>
    </div>
  );
}

function OrderSummary() {
  return (
    <div className="h-fit w-80 rounded-xl border bg-white p-6">
      <h3 className="mb-4 text-3xl font-semibold">Order Summary</h3>

      <div className="flex justify-between">
        <span>Subtotal</span>
        <span>₪165</span>
      </div>
      <div className="mt-2 flex justify-between">
        <span>Shipping</span>
        <span>₪20</span>
      </div>

      <div className="mt-4 flex justify-between border-t pt-4 text-2xl font-semibold">
        <span>Total</span>
        <span>₪185</span>
      </div>

      <button className="mt-6 w-full rounded-lg bg-stone-800 hover:bg-stone-900 py-3 font-semibold text-white">
        Proceed to Checkout
      </button>
    </div>
  );
}

export default function Cart() {
  return (
    <main className="min-h-screen bg-stone-50 px-10 py-12 text-[#1f2340]">
      <h2 className="mb-10 text-center text-5xl font-semibold">Your Cart</h2>

      <div className="mx-auto flex max-w-6xl gap-8">
        <div className="flex-1 space-y-4">
          {items.map((item) => (
            <CartItem key={item.name} item={item} />
          ))}

          <a href="#" className="inline-block text-gray-500">← Continue Shopping</a>
        </div>

        <OrderSummary />
      </div>
    </main>
  );
}