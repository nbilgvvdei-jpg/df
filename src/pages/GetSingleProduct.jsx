import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function GetSingleProduct() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    fetch(`http://localhost:5000/products/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! Status: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error", err);
        setError("Failed to load product data.");
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h1>Loading Product (ID: {id})...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: "20px", color: "red", textAlign: "center" }}>
        <h1>Error: {error}</h1>
        <Link to="/">Буцах</Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h1>Product Not Found (ID: {id})</h1>
        <Link to="/">Буцах</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <Link
        to={`/edit/${product.id}`}
        style={{
          textDecoration: "none",
          padding: "10px 20px",
          backgroundColor: "#ffc107",
          color: "black",
          border: "none",
          borderRadius: "5px",
          display: "inline-block",
          marginRight: "10px",
          fontWeight: "bold",
        }}
      >
        Засах
      </Link>

      <Link
        to="/"
        style={{
          textDecoration: "none",
          padding: "10px 20px",
          border: "1px solid #ddd",
          borderRadius: "5px",
          display: "inline-block",
          marginBottom: "20px",
          backgroundColor: "#f0f0f0",
          color: "black",
        }}
      >
        Бүх Бараа Руу Буцах
      </Link>

      <h1 style={{ borderBottom: "2px solid #007bff", paddingBottom: "10px" }}>
        {product.title}
      </h1>
      <div
        style={{
          display: "flex",
          gap: "20px",
          border: "1px solid #ddd",
          borderRadius: "10px",
          padding: "20px",
          maxWidth: "1000px",
          margin: "20px auto",
          boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
        }}
      >
        <div style={{ flex: "1", minWidth: "300px" }}>
          <img
            src={product.thumbnail}
            alt={product.title}
            style={{
              width: "100%",
              height: "auto",
              objectFit: "cover",
              borderRadius: "8px",
            }}
          />
        </div>

        <div style={{ flex: "2" }}>
          <h2 style={{ marginTop: "0", color: "#007bff" }}>
            Дэлгэрэнгүй Мэдээлэл
          </h2>
          <p>**Тайлбар:** {product.description}</p>
          <p style={{ fontWeight: "bold", fontSize: "1.2em", color: "green" }}>
            Үнэ: ${product.price}
          </p>
          <p>**Рейтинг:** {product.rating} / 5</p>
          <p>**Брэнд:** {product.brand}</p>
          <p>**Ангилал:** {product.category}</p>
        </div>
      </div>
    </div>
  );
}

export default GetSingleProduct;
