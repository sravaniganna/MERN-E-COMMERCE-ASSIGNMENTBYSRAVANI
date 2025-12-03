import React, { useState } from "react";
import { apiRequest } from "../api.js";
import { useAuth } from "../AuthContext.jsx";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product, onAdded }) => {
  const { token, user } = useAuth();
  const [size, setSize] = useState(product.sizes[0] || "M");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleAddToCart = async () => {
    if (!user) {
      navigate("/login");
      return;
    }
    setLoading(true);
    try {
      await apiRequest("/cart", {
        method: "POST",
        token,
        body: {
          productId: product._id,
          size,
          quantity: 1
        }
      });
      onAdded && onAdded();
      alert("Added to cart");
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: 8,
        padding: "0.75rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.5rem"
      }}
    >
      <img
        src={product.imageUrl}
        alt={product.name}
        style={{ width: "100%", height: 180, objectFit: "cover", borderRadius: 4 }}
      />
      <h3 style={{ margin: 0 }}>{product.name}</h3>
      <p style={{ margin: 0, fontSize: 14, color: "#4b5563" }}>
        {product.description}
      </p>
      <p style={{ margin: "0.25rem 0", fontWeight: "bold" }}>${product.price.toFixed(2)}</p>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <select value={size} onChange={(e) => setSize(e.target.value)}>
          {product.sizes.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <button onClick={handleAddToCart} disabled={loading}>
          {loading ? "Adding..." : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
