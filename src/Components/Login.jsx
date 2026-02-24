import { useState } from "react";
import Footer from "./Footer"
import Header from "./Header"
import { useNavigate, Link } from "react-router-dom";


function Login(){

  const [username, setUsername] = useState("");
  const [password, setPassword] =   useState("");
  const navigate=useNavigate();

  const handleLogin = () => {
    // ensure inputs are filled
    if (!username || !password) {
      alert("Both fields are required");
      return;
    }

    // check for hard‑coded admin credentials first
    if (username === "Admin@gmail.com" && password === "12345") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("username", username);
      localStorage.setItem("role", "admin");
      navigate("/admin");
      return;
    }

    // fall back to normal users stored in localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find((u) => u.username === username && u.password === password);

    if (user) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("username", username);
      localStorage.setItem("role", "user");
      navigate("/products");
    } else {
      alert("Invalid username or password");
    }
  };
    return(
        <>
          <Header/>

          <div className="login-container">
        <div className="login-form">
          <h2>Login</h2>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && e.target.nextElementSibling.focus()}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
          />

          <button onClick={handleLogin}>Login</button>
          <p style={{ fontSize: '13px', marginTop: '8px' }}>
            Don't have an account? <Link to="/signup">Sign up</Link>
          </p>
        </div>
      </div>

          <Footer/>
        </>
    )
}
export default Login