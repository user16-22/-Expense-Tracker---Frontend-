import React, { useState, useEffect } from "react";
import { Navbar as BootstrapNavbar, Container } from "react-bootstrap";
import { FaUserCircle } from "react-icons/fa";
import { NavLink } from "react-router-dom"; 
import { jwtDecode } from "jwt-decode"; 

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = sessionStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode(token); 
        setUser(decoded);
      } catch (err) {
        console.error("Invalid token", err);
      }
    }
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    setUser(null);
    window.location.href = "/login";
  };

  return (
    <BootstrapNavbar bg="white" className="shadow-sm mb-3">
      <Container fluid className="d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Monthly Spending</h5>

        <div
          className="position-relative d-flex align-items-center"
          onMouseEnter={() => setShowMenu(true)}
          onMouseLeave={() => setShowMenu(false)}
          style={{ cursor: "pointer" }}
        >
          <FaUserCircle size={36} color="#333" />
          {user?.name && <span className="ms-2">{user.name}</span>}

          {showMenu && (
            <div className="position-absolute bg-white shadow rounded p-2" style={{ right: 0, top: "100%", minWidth: "160px", zIndex: 1000 }}>
             
              <NavLink to="/settings" className="dropdown-item mb-2 text-decoration-none text-dark">Profile</NavLink>

              <div className="dropdown-item text-danger mt-2"onClick={handleLogout}>
                Logout
              </div>
            </div>
          )}
        </div>
      </Container>
    </BootstrapNavbar>
  );
};

export default Navbar;
