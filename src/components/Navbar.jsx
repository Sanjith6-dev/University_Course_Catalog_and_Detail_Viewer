import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const activeStyle = {
    fontWeight: "bold",
    color: "blue",
    textDecoration: "underline",
  };

  return (
    <nav style={{ padding: 20, borderBottom: "1px solid #ccc" }}>
      <NavLink to="/" style={({ isActive }) => (isActive ? activeStyle : undefined)}>
        Home
      </NavLink>
      {" | "}
      <NavLink to="/catalog" style={({ isActive }) => (isActive ? activeStyle : undefined)}>
        Course Catalog
      </NavLink>
    </nav>
  );
}
