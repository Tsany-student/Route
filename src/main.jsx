import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Tugas/Home";
import About from "./Tugas/About";
import Image from "./Tugas/Image";
import DataLayout from "./Tugas/DataLayout";
import Data from "./Tugas/Data";
import Product from "./Tugas/Product";
import ProductSearch from "./Tugas/ProductSearch";
import ProductDetail from "./Tugas/ProductDetail";
import Seller from "./Tugas/Seller";
import Customer from "./Tugas/Customer";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route index element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/images/*" element={<Image />} />

        <Route path="/data" element={<DataLayout />}>
          <Route index element={<Data />} />
          <Route path="products" element={<Product />} />
          <Route path="products/search" element={<ProductSearch />} />
          <Route path="products/:id" element={<ProductDetail />} />
          <Route path="sellers" element={<Seller />} />
          <Route path="customers" element={<Customer />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);