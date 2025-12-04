import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import GetAllProducts from "./pages/GetAllProducts";
import GetSingleProduct from "./pages/GetSingleProduct";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <nav
      style={{
        padding: "10px 20px",
        borderBottom: "1px solid #eee",
        display: "flex",
        gap: "15px",
        backgroundColor: "#f9f9f9",
      }}
    >
      <Link
        to="/"
        style={{
          textDecoration: "none",
          color: "blue",
          fontWeight: "bold",
        }}
      >
        Бүх Бараа
      </Link>
      <Link
        to="/add"
        style={{
          textDecoration: "none",
          color: "green",
          fontWeight: "bold",
        }}
      >
        Бараа Нэмэх
      </Link>
    </nav>
    <Routes>
      <Route path="/" element={<GetAllProducts />}></Route>
      <Route path="/single/:id" element={<GetSingleProduct />}></Route>
      <Route path="/add" element={<AddProduct />}></Route>
      <Route path="/edit/:id" element={<EditProduct />}></Route>{" "}
    </Routes>
  </BrowserRouter>
);
