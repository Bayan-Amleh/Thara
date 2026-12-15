import { Link } from "react-router-dom";
function CartItem({ item, updateQuantity, removeFromCart }) {
  return (
    <div className="flex items-center gap-5 rounded-xl border bg-white p-5">
      <img src={"/products/" + item.id + ".jpeg"} alt={item.title} className="h-24 w-24 rounded-lg"/>

      <div className="flex-1">
        <h3 className="text-2xl font-semibold">{item.title}</h3>
        <p className="text-gray-500">₪{item.price}</p>
      </div>

      <div className="flex items-center gap-4 rounded-full border px-4 py-1">
        <button onClick={() => updateQuantity(item.id, -1)}>-</button>
        <span>{item.qty}</span>
        <button onClick={() => updateQuantity(item.id, 1)}>+</button>
      </div>

      <p className="w-20 text-right text-xl font-semibold">₪{item.price * item.qty}</p>

    <button onClick={() => removeFromCart(item.id)} className="text-gray-400">✕</button>
    </div>
  );
}

function OrderSummary({ subtotal }) {
  const shipping = 20;
const total = subtotal + shipping;
  return (
    <div className="h-fit w-80 rounded-xl border bg-white p-6">
      <h3 className="mb-4 text-3xl font-semibold">Order Summary</h3>

      <div className="flex justify-between">
        <span>Subtotal</span>
        <span>₪{subtotal}</span>
      </div>
      <div className="mt-2 flex justify-between">
        <span>Shipping</span>
        <span>₪20</span>
      </div>

      <div className="mt-4 flex justify-between border-t pt-4 text-2xl font-semibold">
        <span>Total</span>
        <span>₪{total}</span>
      </div>

      <button className="mt-6 w-full rounded-lg bg-stone-800 hover:bg-stone-900 py-3 font-semibold text-white">
        Proceed to Checkout
      </button>
    </div>
  );
}

export default function Cart({ items, updateQuantity, removeFromCart }) {
  const subtotal = items.reduce(
  (total, item) => total + item.price * item.qty, 0 );
  return (
    <main className="min-h-screen bg-stone-50 px-10 py-12 text-[#1f2340]">
      <h2 className="mb-10 text-center text-5xl font-semibold">Your Cart</h2>

      <div className="mx-auto flex max-w-6xl gap-8">
        <div className="flex-1 space-y-4">
          {items.map((item) => (
          <CartItem key={item.id} item={item} updateQuantity={updateQuantity} removeFromCart={removeFromCart}/>
          ))}

     <Link to="/products" className="inline-block text-gray-500">
  ← Continue Shopping
</Link>
        </div>

        <OrderSummary subtotal={subtotal} />
      </div>
    </main>
  );
}