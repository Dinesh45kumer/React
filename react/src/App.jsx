
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Payment from "./pages/Payment";
import Orders from "./pages/Orders";

function App() {

  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={
            <Home
              cart={cart}
              setCart={setCart}
            />
          }
        />

        <Route
          path="/cart"
          element={
            <Cart cart={cart} />
          }
        />

        <Route
          path="/checkout"
          element={<Checkout />}
        />

        <Route
          path="/payment"
          element={
            <Payment
              cart={cart}
              setCart={setCart}
              orders={orders}
              setOrders={setOrders}
            />
          }
        />

        <Route
          path="/orders"
          element={
            <Orders orders={orders} />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;