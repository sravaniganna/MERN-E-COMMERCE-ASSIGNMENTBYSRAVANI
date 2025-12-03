import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext.jsx";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav
      style={{
        background: "#111827",
        color: "white",
        padding: "0.75rem 1rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}
    >
      <div>
        <Link to="/" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>
          Clothing Store
        </Link>
      </div>
      <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        <Link to="/" style={{ color: "white" }}>
          Products
        </Link>
        {user && (
          <>
            <Link to="/cart" style={{ color: "white" }}>
              Cart
            </Link>
            <Link to="/orders" style={{ color: "white" }}>
              Orders
            </Link>
          </>
        )}
        {!user ? (
          <>
            <Link to="/login" style={{ color: "white" }}>
              Login
            </Link>
            <Link to="/register" style={{ color: "white" }}>
              Register
            </Link>
          </>
        ) : (
          <button
            onClick={handleLogout}
            style={{
              background: "transparent",
              border: "1px solid white",
              color: "white",
              padding: "0.25rem 0.75rem",
              cursor: "pointer"
            }}
          >
            Logout ({user.name})
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
