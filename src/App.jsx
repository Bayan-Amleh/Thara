
import { Routes, Route } from 'react-router-dom';
import { useState } from 'react';

import Header from './components/Header';
import Footer from './components/Footer';
import GatesScene from './components/GatesScene';

import Home from './pages/Home/Home';
import Explore from './pages/Exploring/Explore';

import CityTemplate from './pages/Cities/CityTemplate';
import Nablus from './pages/Cities/Nablus';
import Gaza from './pages/Cities/Gaza';
import Ramallah from './pages/Cities/Ramallah';
import Betlahem from './pages/Cities/betlahem';
import Jerusalem from './pages/Cities/jerusalem';
import Jenin from './pages/Cities/Jenin';

import Plan from './pages/TripPlanner/Plan';

import Products from './pages/Products/Products';
import ProductDetails from './pages/Products/ProductDetails';
import Cart from './pages/Products/Cart';

import Login from './pages/Login/Login';
import Signup from './pages/Signup/Signup';
import About from './pages/About/About';

export default function App() {
  const [cartItems, setCartItems] = useState([]);

  function addToCart(product) {
    const found = cartItems.find((item) => item.id === product.id);

    if (found) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, qty: 1 }]);
    }
  }

  function updateQuantity(id, change) {
    setCartItems(
      cartItems
        .map((item) =>
          item.id === id
            ? { ...item, qty: item.qty + change }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  }

  function removeFromCart(id) {
    setCartItems(cartItems.filter((item) => item.id !== id));
  }

  return (
    <>
      <Header />

      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Explore */}
        <Route path="/explore" element={<Explore />} />

        {/* Cities */}
        <Route path="/cities" element={<GatesScene />} />

        <Route path="/cities/nablus" element={<Nablus />} />
        <Route path="/cities/gaza" element={<Gaza />} />
        <Route path="/cities/ramallah" element={<Ramallah />} />
        <Route path="/cities/bethlehem" element={<Betlahem />} />
        <Route path="/cities/jerusalem" element={<Jerusalem />} />
        <Route path="/cities/jenin" element={<Jenin />} />

        {/* General City Template */}
        <Route path="/cities/:cityId" element={<CityTemplate />} />

        {/* Trip Planner */}
        <Route path="/plan" element={<Plan />} />

        {/* Products */}
        <Route
          path="/products"
          element={<Products addToCart={addToCart} />}
        />

        <Route
          path="/products/:id"
          element={<ProductDetails addToCart={addToCart} />}
        />

        {/* Cart */}
        <Route
          path="/cart"
          element={
            <Cart
              items={cartItems}
              updateQuantity={updateQuantity}
              removeFromCart={removeFromCart}
            />
          }
        />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* About */}
        <Route path="/about" element={<About />} />
      </Routes>

      <Footer />
    </>
  );
}
