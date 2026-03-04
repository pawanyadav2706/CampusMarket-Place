import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Login from './assets/Pages/Login'; 
import Productsales from './assets/Pages/Productsales';
import Home from './assets/Pages/Home';
import AboutUs from './assets/Pages/AboutUs';
import SafetyGuidelines from './assets/Pages/SafetyGuidelines';
import Books from './assets/Pages/Books';
import Electronics from './assets/Pages/Electronics';
import Gear from './assets/Pages/Gear';
import AllProducts from './assets/Pages/AllProducts';
import Search from './assets/Pages/Search';
import HowItWorks from './assets/Pages/HowItWorks';
import CampusAmbassadors from './assets/Pages/CampusAmbassadors';
import SuccessStories from './assets/Pages/SuccessStories';
import Dashboard from './assets/Pages/Dashboard';
import ProductDetail from './assets/Pages/ProductDetail';


function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/productsales" element={<Productsales />} />
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<AboutUs />} />
      <Route path="/safety" element={<SafetyGuidelines />} />
      <Route path="/category/books" element={<Books />} />
      <Route path="/category/electronics" element={<Electronics />} />
      <Route path="/category/gear" element={<Gear />} />
      <Route path="/all-products" element={<AllProducts />} />
      <Route  path="/search" element={<Search />} />
      <Route path='/how-it-works' element={<HowItWorks/>}/>
      <Route path='/ambassadors' element={<CampusAmbassadors/>}/>
      <Route path='/stories' element={<SuccessStories/>}/>
      <Route path='/HelpCenter' element={<SuccessStories/>}/>
      <Route path='/Dashboard' element={<Dashboard/>}/>
      <Route path='/product-detail' element={<ProductDetail/>}/>
    </Routes>
  );
}

export default App;