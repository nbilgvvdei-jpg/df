import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const AddProduct = () => {
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const newProduct = {
      title: productName,
      price: parseFloat(productPrice),
    };

    try {
      const response = await fetch("https://dummyjson.com/products/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newProduct),
      });

      if (response.ok) {
        alert(`Бүтээгдэхүүн амжилттай нэмэгдлээ! (Нэр: ${productName})`);
        setProductName("");
        setProductPrice("");
        navigate("/");
      } else {
        const errorData = await response.json();
        alert(`Бүтээгдэхүүн нэмэхэд алдаа гарлаа: ${errorData.message}`);
      }
    } catch (error) {
      console.error("API-тай холбогдоход алдаа гарлаа:", error);
      alert("Сүлжээний алдаа гарлаа.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "600px",
        margin: "40px auto",
        border: "1px solid #e0e0e0",
        borderRadius: "12px",
        boxShadow: "0 6px 15px rgba(0, 0, 0, 0.1)",
        backgroundColor: "#ffffff",
      }}
    >
      <Link
        to="/"
        style={{
          textDecoration: "none",
          color: "#007bff",
          marginBottom: "20px",
          display: "inline-block",
        }}
      >
        Бүх Бараа Руу Буцах
      </Link>
      <h2
        style={{
          textAlign: "center",
          color: "#333",
          borderBottom: "2px solid #007bff",
          paddingBottom: "10px",
          marginBottom: "30px",
        }}
      >
        Шинэ Бүтээгдэхүүн Нэмэх
      </h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "20px" }}>
          <label
            htmlFor="name"
            style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "600",
              color: "#555",
            }}
          >
            Бүтээгдэхүүний Нэр:
          </label>
          <input
            id="name"
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "6px",
              boxSizing: "border-box", // padding-ийг нийт өргөнд багтаах
            }}
          />
        </div>
        <div style={{ marginBottom: "20px" }}>
          <label
            htmlFor="price"
            style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "600",
              color: "#555",
            }}
          >
            Үнэ:
          </label>
          <input
            id="price"
            type="number"
            value={productPrice}
            onChange={(e) => setProductPrice(e.target.value)}
            required
            min="0"
            step="0.01"
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "6px",
              boxSizing: "border-box",
            }}
          />
        </div>
        <div style={{ marginBottom: "30px" }}>
          <label
            htmlFor="file"
            style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "600",
              color: "#555",
            }}
          >
            Зураг Оруулах:
          </label>
          <input
            id="file"
            type="file"
            className="said"
            style={{
              padding: "10px 0",
            }}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: loading ? "#90ee90" : "#28a745",
            color: "white",
            border: "none",
            borderRadius: "6px",
            fontSize: "16px",
            cursor: loading ? "not-allowed" : "pointer",
            transition: "background-color 0.3s",
            fontWeight: "bold",
          }}
        >
          {loading ? "Хадгалж байна..." : " Бүтээгдэхүүн Нэмэх"}
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
