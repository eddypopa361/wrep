import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import FAQTerms from "./pages/FAQTerms";
export default function App(){
  return (
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/products" element={<Products/>}/>
      <Route path="/faq" element={<FAQTerms/>}/>
      <Route path="/terms" element={<FAQTerms/>}/>
      <Route path="/privacy" element={<FAQTerms/>}/>
    </Routes>
  );
}
