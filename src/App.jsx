import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home/Home'
import Explore from './pages/Exploring/Explore'
import CityTemplate from './pages/Cities/CityTemplate'
import Nablus from './pages/Cities/Nablus'
import Gaza from './pages/Cities/Gaza'
import Ramallah from "./pages/Cities/Ramallah";
import Plan from './pages/TripPlanner/Plan'
import Products from './pages/Products/Products'
import Cart from './pages/Products/Cart'
import Login from './pages/Login/Login'
import Signup from './pages/Signup/Signup'
import About from './pages/About/About'

export default function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />

        <Route path="/cities/nablus" element={<Nablus />} />
<Route path="/cities/gaza" element={<Gaza />} />

<Route path="/cities/ramallah" element={<Ramallah />} />
        <Route path="/cities/:cityId" element={<CityTemplate />} />
        <Route path="/plan" element={<Plan />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  )
}