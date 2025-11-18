import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./Components/Layout";

import AddProduct from "./pages/Admin/AddProduct";
import ProductList from "./pages/Admin/ProductList";
import Orders from "./pages/Admin/OrderList";
import FeedBack from "./pages/Admin/Feedback";
import Analytics from "./pages/Admin/Analytics";
import Login from "./pages/Login";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      <Routes>
        {/* Public route */}
        <Route path="/" element={<Login onLogin={() => setIsLoggedIn(true)} />} />

        {/* Protected routes */}
        {isLoggedIn && (
          <Route element={<Layout />}>
            <Route path="/admin/AddProduct" element={<AddProduct />} />
            <Route path="/admin/ProductList" element={<ProductList />} />
            <Route path="/admin/Orders" element={<Orders />} />
            <Route path="/admin/FeedBack" element={<FeedBack />} />
            <Route path="/admin/Analytics" element={<Analytics />} />
          </Route>
        )}

        {/* Redirect if not logged in */}
        {!isLoggedIn && (
          <Route path="/" element={<Navigate to="/" replace />} />
        )}
      </Routes>
    </Router>
  );
}

export default App;
