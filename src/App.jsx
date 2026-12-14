import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Header from './components/Header'
import Home from './pages/Home/Home'
import Explore from './pages/Exploring/Explore'
import CityTemplate from './pages/Cities/CityTemplate'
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
        <Route path="/Hebron" element ={<Hebron />} />
      </Routes>
      <Footer />
    </>      

  )
}