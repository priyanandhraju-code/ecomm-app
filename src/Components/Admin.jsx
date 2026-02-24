import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import img1 from "./image1.jpeg";

function Admin() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("username");
    localStorage.removeItem("role");
    navigate("/login");
  };

  const addProduct = () => {
    const name = prompt("Product name?");
    if (!name) return;
    const price = prompt("Product price?");
    if (!price) return;
    const stored = JSON.parse(localStorage.getItem("products")) || [];
    const newProd = { id: Date.now(), name, price, image: img1 };
    localStorage.setItem("products", JSON.stringify([...stored, newProd]));
    alert("Product added");
  };

  const deleteProduct = () => {
    const stored = JSON.parse(localStorage.getItem("products")) || [];
    if (stored.length === 0) {
      alert("No products available");
      return;
    }
    const list = stored.map(p => `${p.id}: ${p.name}`).join("\n");
    const idStr = prompt("Enter id to delete\n" + list);
    const id = parseInt(idStr);
    if (!id) return;
    const updated = stored.filter(p => p.id !== id);
    localStorage.setItem("products", JSON.stringify(updated));
    alert("Product removed");
  };

  return (
    <>
      <Header />
      <div className="admin-page">
        <h2>Admin Dashboard</h2>
        <div className="admin-buttons">
          <button className="btn" onClick={addProduct}>Add Product</button>
          <button className="btn" style={{ marginLeft: 8 }} onClick={deleteProduct}>Delete Product</button>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Admin;
