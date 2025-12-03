import React, { useEffect, useState } from "react";
import { apiRequest } from "../api.js";
import { useAuth } from "../AuthContext.jsx";

const Orders = () => {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await apiRequest("/orders/my", { token });
        setOrders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  return (
    <div>
      <h2>My Orders</h2>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {orders.length === 0 && !loading && <p>No orders yet.</p>}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {orders.map((order) => (
          <li
            key={order._id}
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: 8,
              padding: "0.75rem",
              marginBottom: "0.75rem"
            }}
          >
            <div style={{ fontWeight: "bold" }}>Order #{order._id}</div>
            <div style={{ fontSize: 14 }}>
              Date: {new Date(order.orderDate || order.createdAt).toLocaleString()}
            </div>
            <div style={{ fontSize: 14 }}>
              Total: ${order.totalPrice.toFixed(2)}
            </div>
            <ul>
              {order.items.map((item, idx) => (
                <li key={idx} style={{ fontSize: 14 }}>
                  {item.name} (Size: {item.size}) x {item.quantity} - $
                  {item.price.toFixed(2)}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Orders;
