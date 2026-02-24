import { useNavigate } from "react-router-dom"
import { useState, useEffect } from "react"
import Header from "./Header"
import Footer from "./Footer"
import img1 from "./image1.jpeg"
import img2 from "./image2.jpeg"
import img3 from "./image3.jpeg"

function Product() {
  const navigate = useNavigate()
  const isAdmin = localStorage.getItem("role") === "admin";

  const defaultProducts = [
    { id: 1, name: "Mobile", price: "Rs.95,000", image: img1 },
    { id: 2, name: "Laptop", price: "Rs.1,20,000", image: img2 },
    { id: 3, name: "Headset", price: "Rs.5,000", image: img3 },
  ];

  const [products, setProducts] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("products"));
    if (stored && Array.isArray(stored)) {
      setProducts(stored);
    } else {
      setProducts(defaultProducts);
      localStorage.setItem("products", JSON.stringify(defaultProducts));
    }
  }, []);

  const save = (list) => {
    setProducts(list);
    localStorage.setItem("products", JSON.stringify(list));
  };

  const handleAddToCart = (p) => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }
    const cartData = JSON.parse(localStorage.getItem("cart")) || [];
    cartData.push(p);
    localStorage.setItem("cart", JSON.stringify(cartData));
    navigate("/cart");
  };

  const handleAddProduct = () => {
    const name = prompt("Product name?");
    if (!name) return;
    const price = prompt("Product price?");
    if (!price) return;
    const newProd = {
      id: Date.now(),
      name,
      price,
      image: img1, // default image
    };
    save([...products, newProd]);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this product?")) return;
    const updated = products.filter((p) => p.id !== id);
    save(updated);
  };

  return (
    <>
      <Header />
      <div className="products">
        {isAdmin && (
          <div className="admin-controls" style={{ marginBottom: 16 }}>
            <button className="btn" onClick={handleAddProduct}>Add Product</button>
          </div>
        )}
        {products.map((product) => (
          <div className="product" key={product.id}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.price}</p>
            <button onClick={() => handleAddToCart(product)}>Add to Cart</button>
            {isAdmin && (
              <button
                className="btn delete-btn"
                style={{ marginLeft: 8 }}
                onClick={() => handleDelete(product.id)}
              >
                Delete Product
              </button>
            )}
          </div>
        ))}
      </div>
      <Footer />
    </>
  )
}

export default Product
