import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [productTitle, setProductTitle] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetch(`http://localhost:5000/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Бүтээгдэхүүнийг татаж чадсангүй.");
        return res.json();
      })
      .then((data) => {
        setProductTitle(data.title);
        setProductPrice(data.price);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const updatedProduct = {
      title: productTitle,
      price: parseFloat(productPrice),
    };

    try {
      const response = await fetch(`http://localhost:5000/products/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedProduct),
      });

      if (response.ok) {
        alert(
          `Бүтээгдэхүүн ID: ${id} амжилттай засагдлаа! (Dummy API-д бодит өөрчлөлт орохгүй)`
        );
        navigate(`/single/${id}`);
      } else {
        alert("Засварлах үед алдаа гарлаа!");
      }
    } catch (error) {
      console.error("API-тай холбогдоход алдаа гарлаа:", error);
      alert("Сүлжээний алдаа гарлаа.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        Барааны мэдээлэл ачаалж байна...
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: "20px", color: "red", textAlign: "center" }}>
        Алдаа: {error}
      </div>
    );
  }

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
        to={`/single/${id}`}
        style={{
          textDecoration: "none",
          color: "#333",
          marginBottom: "20px",
          display: "inline-block",
        }}
      >
        Дэлгэрэнгүй Рүү Буцах
      </Link>
      <h2
        style={{
          textAlign: "center",
          color: "#333",
          borderBottom: "2px solid #ffc107",
          paddingBottom: "10px",
          marginBottom: "30px",
        }}
      >
        Бараа Засах (ID: {id})
      </h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "20px" }}>
          <label
            htmlFor="title"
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
            id="title"
            type="text"
            value={productTitle}
            onChange={(e) => setProductTitle(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "6px",
              boxSizing: "border-box",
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

        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: isSubmitting ? "#ffeb3b" : "#ffc107",
            color: "black",
            border: "none",
            borderRadius: "6px",
            fontSize: "16px",
            cursor: isSubmitting ? "not-allowed" : "pointer",
            transition: "background-color 0.3s",
            fontWeight: "bold",
          }}
        >
          {isSubmitting ? " Хадгалж байна..." : " Өөрчлөлтийг Хадгалах"}
        </button>
      </form>
    </div>
  );
};

export default EditProduct;
