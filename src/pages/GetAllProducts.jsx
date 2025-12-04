import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function GetAllProducts() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => {
        if (!res.ok) {
          throw new Error(
            `HTTP error! Status: ${res.status} ${res.statusText}`
          );
        }
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setError(null);
      })
      .catch((err) => {
        console.error("Fetch error:", err.message);
        setError(err.message);
      });
  }, []);

  const handleDelete = async (id, e) => {
    e.preventDefault();

    if (
      !window.confirm(
        `Та ID ${id} бүтээгдэхүүнийг устгахдаа итгэлтэй байна уу?`
      )
    ) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        alert(
          `Бүтээгдэхүүн ID: ${id} амжилттай устгагдлаа. (Жич: Dummy API-д бодит өөрчлөлт орохгүй)`
        );

        setProducts(products.filter((p) => p.id !== id));
      } else {
        alert("Устгахад алдаа гарлаа!");
      }
    } catch (error) {
      console.error("Устгах үеийн алдаа:", error);
      alert("Сүлжээний алдаа гарлаа.");
    }
  };

  if (error) {
    return (
      <div style={{ padding: "20px", color: "red", textAlign: "center" }}>
        <h1>Алдаа гарлаа!</h1>
        <p>Мэдээлэл татаж чадсангүй: {error}</p>
      </div>
    );
  }

  if (products.length === 0 && !error) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h1>Products (0)</h1>
        <p>Бүтээгдэхүүнүүд ачаалж байна...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Products ({products.length})</h1>
      <Link
        to={"/add"}
        style={{
          textDecoration: "none",
          padding: "10px 15px",
          backgroundColor: "green",
          color: "white",
          borderRadius: "5px",
          display: "inline-block",
          marginBottom: "20px",
          fontWeight: "bold",
        }}
      >
        Шинэ Бараа Нэмэх
      </Link>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "15px",
        }}
      >
        {products.length > 0
          ? products?.map((p) => (
              <Link
                to={`/single/${p.id}`}
                key={p.id}
                style={{
                  textDecoration: "none",
                  color: "inherit",
                }}
              >
                <div
                  style={{
                    border: "1px solid #ddd",
                    borderRadius: "10px",
                    padding: "10px",
                    textAlign: "center",
                    cursor: "pointer",
                    transition: "box-shadow 0.3s",
                  }}
                >
                  <img
                    src={p.thumbnail}
                    alt={p.title}
                    style={{
                      width: "100%",
                      height: "150px",
                      objectFit: "cover",
                      borderRadius: "8px",
                    }}
                  />
                  <h3 style={{ fontSize: "16px" }}>{p.title}</h3>
                  <p>${p.price}</p>
                  <p>Рейтинг: {p.rating}</p>

                  <button
                    onClick={(e) => handleDelete(p.id, e)}
                    style={{
                      marginTop: "10px",
                      padding: "8px 12px",
                      backgroundColor: "#dc3545",
                      color: "white",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                      fontSize: "14px",
                    }}
                  >
                    Устгах
                  </button>
                </div>
              </Link>
            ))
          : null}
      </div>
    </div>
  );
}

export default GetAllProducts;
