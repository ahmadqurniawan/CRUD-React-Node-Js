import React from "react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  return (
    <aside
      className="menu has-background-link-dark p-3"
      style={{ minHeight: "100vh", width: "220px" }}
    >
      <p className="menu-label has-text-white has-text-weight-bold mb-3">
        TOKO MICROSERVICE
      </p>
      <ul className="menu-list">
        <li>
          <Link
            to="/"
            className={`has-text-white py-2 px-3 is-block ${
              location.pathname === "/" ? "has-background-link-light has-text-dark" : ""
            }`}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/produk"
            className={`has-text-white py-2 px-3 is-block ${
              location.pathname === "/produk" ? "has-background-link-light has-text-dark" : ""
            }`}
          >
            Produk
          </Link>
        </li>
        <li>
          <Link
            to="/transaksi"
            className={`has-text-white py-2 px-3 is-block ${
              location.pathname === "/transaksi" ? "has-background-link-light has-text-dark" : ""
            }`}
          >
            Transaksi
          </Link>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
