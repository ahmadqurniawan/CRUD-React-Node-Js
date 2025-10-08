import React from "react";

const Navbar = () => {
  return (
    <nav className="navbar is-dark py-2 px-4" style={{ marginLeft: 0 }}>
      <div className="navbar-brand">
        <span className="navbar-item has-text-weight-bold has-text-white">
          {/* Beranda */}
        </span>
      </div>
      <div className="navbar-end">
        <div className="navbar-item">
          <button className="button is-danger is-small">Logout</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
