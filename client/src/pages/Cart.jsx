import React, { useEffect, useState } from "react";
import { apiRequest } from "../api.js";
import { useAuth } from "../AuthContext.jsx";

const Cart = () => {
  const { token } = useAuth();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);
  const [checkingOut, setCheckingOut] = useState(false);
  const [error, setError] = useState(null);

  const loadCart = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiRequest("/cart", { token });
      setCart(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const updateQuantity = async (itemId, quantity) => {
    try {
      const data = await apiRequest(`/cart/${itemId}`, {
        method: "PUT",
        token,
        body: { quantity }
      });
      setCart(data);
    } catch (err) {
      alert(err.message);
    }
  };

  const removeItem = async (itemId) => {
    try {
      const data = await apiRequest(`/cart/${itemId}`, {
        method: "DELETE",
        token
      });
      setCart(data);
    } catch (err) {
      alert(err.message);
    }
  };

  const total =
    cart?.items?.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    ) || 0;

  const handleCheckout = async () => {
    if (!cart || !cart.items || cart.items.length === 0) return;
    setCheckingOut(true);
    try {
      await apiRequest("/orders/checkout", {
        method: "POST",
        token
      });
      alert("Order placed! Check your email for confirmation.");
      await loadCart();
    } catch (err) {
      alert(err.message);
    } finally {
      setCheckingOut(false);
    }
  };

  return (
    <div>
      <h2>Shopping Cart</h2>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {cart && cart.items.length === 0 && <p>Your cart is empty.</p>}
      {cart && cart.items.length > 0 && (
        <>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {cart.items.map((item) => (
              <li
                key={item._id}
                style={{
                  borderBottom: "1px solid #e5e7eb",
                  padding: "0.5rem 0",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "0.5rem"
                }}
              >
                <div>
                  <div style={{ fontWeight: "bold" }}>{item.product.name}</div>
                  <div style={{ fontSize: 14 }}>
                    Size: {item.size} &middot; ${item.product.price.toFixed(2)}
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <input
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={(e) =>
                      updateQuantity(item._id, Number(e.target.value))
                    }
                    style={{ width: 60 }}
                  />
                  <button onClick={() => removeItem(item._id)}>Remove</button>
                </div>
              </li>
            ))}
          </ul>
          <p style={{ fontWeight: "bold", marginTop: "1rem" }}>
            Total: ${total.toFixed(2)}
          </p>
          <button onClick={handleCheckout} disabled={checkingOut}>
            {checkingOut ? "Placing order..." : "Checkout"}
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
