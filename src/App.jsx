
"use client"

import { BrowserRouter } from "react-router-dom";
import Navbar from "./Component/Navbar";
import Footer from "./Component/Footer";
import HomePage from "./Component/Page/HomePage";
export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <HomePage />
      <Footer />
    </BrowserRouter>
  );
}

