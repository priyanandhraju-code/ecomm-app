import { Link, useNavigate } from "react-router-dom"
import { useState, useEffect } from "react";

function Header({ username }) {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState("");
    const [role, setRole] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const loggedIn = localStorage.getItem("isLoggedIn");
        const savedUsername = localStorage.getItem("username");
        const savedRole = localStorage.getItem("role");
        if (loggedIn) {
            setIsLoggedIn(true);
            setUser(savedUsername);
            if (savedRole) setRole(savedRole);
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("username");
        localStorage.removeItem("role");
        setIsLoggedIn(false);
        setUser("");
        setRole("");
        navigate("/login");
    };

    return(
        <>
        <header>
            <h1>🛍️ My Shop KL University</h1>
            
                <nav>
                    <Link to="/">Home</Link>
                    <Link to="/products">Products</Link>
                    {isLoggedIn && role === "admin" && <Link to="/admin">Admin</Link>}
                    {isLoggedIn ? (
                        <>
                          <Link to="/cart">Cart</Link>
                          <button onClick={handleLogout} className="btn">Log Out</button>
                        </>
                      ) : (
                        <>
                          <Link to="/login">Login</Link>
                          <Link to="/signup">Signup</Link>
                        </>
                      )}
        </nav>
            <div id="user-display">
                {isLoggedIn ? `Welcome, ${user}`  :  ""}
            </div> 
            
        </header>
        </>
    )
}

export default Header