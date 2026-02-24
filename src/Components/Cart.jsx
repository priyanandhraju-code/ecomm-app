import { useState, useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(cart);
  }, []);

  const removeItem = (index) => {
    const updatedCart = cartItems.filter((_, i) => i !== index);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => {
      const price = parseInt(item.price.replace(/\D/g, "")) || 0;
      return total + price;
    }, 0);
  };

  const handleCheckout = () => {
    if (cartItems.length > 0) {
      alert("Order placed successfully!");
      localStorage.removeItem("cart");
      setCartItems([]);
      navigate("/products");
    }
  };

  return (
    <>
      <Header />
      <div className="cart-container">
        <h1>Shopping Cart</h1>
        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is empty. Start shopping!</p>
            <button onClick={() => navigate("/products")} style={{ marginTop: "20px" }}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map((item, index) => (
                <div className="cart-item" key={index}>
                  <img src={item.image} alt={item.name} />
                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                  </div>
                  <div className="cart-item-price">{item.price}</div>
                  <button
                    className="cart-item-remove"
                    onClick={() => removeItem(index)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            <div className="cart-summary">
              <h3>Order Summary</h3>
              <div className="cart-total">
                Total: Rs.{getTotalPrice().toLocaleString()}
              </div>
              <div className="cart-actions">
                <button onClick={() => navigate("/products")}>
                  Continue Shopping
                </button>
                <button
                  onClick={handleCheckout}
                  style={{ background: "#10b981" }}
                >
                  Checkout
                </button>
              </div>
            </div>
          </>
        )}
      </div>
      <Footer />
    </>
  );
}

export default Cart;