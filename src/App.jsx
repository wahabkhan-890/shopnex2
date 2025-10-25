import React from "react";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import RootLayout from "./router/RootLayout.jsx";
import Home from "./pages/Home.jsx";
import Chackout from "./pages/Chackout.jsx";
import Cart from "./pages/Cart.jsx";
import './App.css'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="/Chackout" element={<Chackout />} />
        <Route path="/cart" element={<Cart />} />
      </Route>
    </Routes>
  );
};

export default App;