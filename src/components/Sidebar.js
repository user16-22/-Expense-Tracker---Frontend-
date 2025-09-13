import React from "react";
import { Nav } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { House, DollarSign, Settings } from "lucide-react";

const Sidebar = () => {
  return (
    <motion.div
      initial={{ x: -220 }}
      animate={{ x: 0 }}
      transition={{ type: "spring", stiffness: 70 }}
      className="vh-100 p-3 shadow"
      style={{
    width: "220px",
    height: "100vh",       
    backgroundColor: "#0d6efd",
    color: "white",
    position: "fixed",     
    top: 0,
    left: 0,
    zIndex: 1000,          
    overflowY: "auto"      
  }}
    >
      <motion.h4
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="fw-bold mb-4 text-white" 
      >
        Expense Tracker
      </motion.h4>

      <Nav className="flex-column gap-3">
        <motion.div whileHover={{ scale: 1.05, x: 5 }}>
          <NavLink 
            to="/dashboard" 
            className="d-flex align-items-center gap-2 text-white text-decoration-none"
          >
            <House size={18} /> Dashboard
          </NavLink>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05, x: 5 }}>
          <NavLink 
            to="/expenses" 
            className="d-flex align-items-center gap-2 text-white text-decoration-none"
          >
            <DollarSign size={18} /> Expenses
          </NavLink>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05, x: 5 }}>
          <NavLink 
            to="/settings" 
            className="d-flex align-items-center gap-2 text-white text-decoration-none"
          >
            <Settings size={18} /> Settings
          </NavLink>
        </motion.div>
      </Nav>
    </motion.div>
  );
};

export default Sidebar;
