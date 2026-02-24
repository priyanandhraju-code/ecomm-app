import Home from "./Components/Home";
import "./Components/Styles.css";
import Product from "./Components/Products";
import Login from "./Components/Login";
import Signup from "./Components/Signup";
import Cart from "./Components/Cart";
import Admin from "./Components/Admin";
import { RequireAdmin } from "./Components/RequireAdmin";
import { HashRouter, Route, Routes } from "react-router-dom";

function App(){
  return(
    <>
    <HashRouter>
        <Routes>
          <Route path="/" element= {<Home />}/>
          <Route path="/products" element={<Product/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/signup" element={<Signup/>}/>
          <Route path="/cart" element={<Cart/>}/>
          <Route
            path="/admin"
            element={
              <RequireAdmin>
                <Admin />
              </RequireAdmin>
            }
          />
        </Routes>
    </HashRouter>
    </>
  )
}
export default App