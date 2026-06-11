import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>E-Commerce Store</h2>

      <Link to="/">Home</Link> |{" "}
      <Link to="/cart">Cart</Link> |{" "}
      <Link to="/orders">Orders</Link>
    </nav>
  );
}

export default Navbar;