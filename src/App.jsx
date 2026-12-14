import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Header from './components/Header'
import Home from './pages/Home/Home'
import Explore from './pages/Exploring/Explore'
import CityTemplate from './pages/Cities/CityTemplate'
import Nablus from './pages/Cities/Nablus'
import Plan from './pages/TripPlanner/Plan'
import Products from './pages/Products/Products'
import Cart from './pages/Products/Cart'
import Login from './pages/Login/Login'
import Signup from './pages/Signup/Signup'
import About from './pages/About/About'
import Footer from "./components/Footer";
import GatesScene from "./components/GatesScene";
import Betlahem from './pages/Cities/betlahem';
import Hebron from "./pages/Cities/Hebron";
export default function App() {
  const [selectedCities, setSelectedCities] = useState([]);

  const addCityToTrip = (city) => {
    setSelectedCities((currentCities) => {
      if (currentCities.includes(city)) {
        return currentCities;
      }
      return [...currentCities, city];
    });
  };
import Gaza from "./pages/Cities/Gaza";
import Ramallah from "./pages/Cities/Ramallah";


import Betlahem from './pages/Cities/betlahem';

export default function App() {
  return <Betlahem/>;

export default function App() {
  const [cartItems, setCartItems] = useState([]);
    function addToCart(product) {
     
  const found = cartItems.find((item) => item.id === product.id);

  if (found) {
    setCartItems(cartItems.map((item) =>
      item.id === product.id
        ? { ...item, qty: item.qty + 1 }
        : item
    ));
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
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
       <Route
  path="/cities/:cityId"
  element={<CityTemplate onAddToTrip={addCityToTrip} />}
/>

<Route
  path="/plan"
  element={<Plan selectedCities={selectedCities} />}
/>
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/about" element={<About />} />
        <Route path="/cities" element={<GatesScene />} />
        <Route path="/cities/bethlehem" element={<Betlahem />} />
        <Route path="/cities/nablus" element={<Nablus />} />
        <Route path="/cities/gaza" element={<Gaza />} />
      </Routes>
      <Footer />
    </>      

  )
}