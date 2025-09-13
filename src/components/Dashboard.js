import React, { useEffect, useState, useMemo } from "react";
import Navbar from "./Navbar";
import { Table, Card, Container, Row, Col } from "react-bootstrap";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import axios from "axios";

const COLORS = ["#007bff", "#28a745", "#ffc107", "#dc3545", "#6f42c1"];

const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);

  // Fetch expenses from backend
  const fetchExpenses = async () => {
    try {
      const res = await axios.get("http://localhost:7000/expenses/list");
      setExpenses(res.data);
    } catch (error) {
      console.error("Error fetching expenses:", error);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  // Daily expenses for BarChart
  const dailyData = useMemo(() => {
    const map = {};
    expenses.forEach((exp) => {
      const date = new Date(exp.date).toLocaleDateString();
      map[date] = (map[date] || 0) + Number(exp.amount);
    });
    return Object.keys(map).map((date) => ({ date, amount: map[date] }));
  }, [expenses]);

  // Category-wise expenses for PieChart
  const categoryData = useMemo(() => {
    const map = {};
    expenses.forEach((exp) => {
      map[exp.category] = (map[exp.category] || 0) + Number(exp.amount);
    });
    return Object.keys(map).map((cat) => ({ name: cat, value: map[cat] }));
  }, [expenses]);

  // Total expenses for current month
  const currentMonthTotal = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    return expenses
      .filter((exp) => {
        if (!exp.date) return false;
        const expDate = new Date(exp.date);
        if (isNaN(expDate.getTime())) return false;
        return expDate.getMonth() === currentMonth && expDate.getFullYear() === currentYear;
      })
      .reduce((acc, exp) => {
        const amount = Number(exp.amount);
        return isNaN(amount) ? acc : acc + amount;
      }, 0);
  }, [expenses]);

  // Total expenses (all time)
  const totalExpenses = useMemo(() => {
    return expenses.reduce((acc, exp) => {
      const amount = Number(exp.amount);
      return isNaN(amount) ? acc : acc + amount;
    }, 0);
  }, [expenses]);

  const currentMonthName = useMemo(() => {
    return new Date().toLocaleString("default", { month: "long" });
  }, []);

  return (
    <div style={{ marginLeft: "240px", padding: "20px" }}>
      <Navbar onAddExpense={fetchExpenses} />

      <Container fluid>
        {/* Total Cards */}
        
          

          <Col md={6}>
            <Card className="text-center shadow-sm">
              <Card.Body>
                <Card.Title>Total Expenses (All Time)</Card.Title>
                <Card.Text style={{ fontSize: "1.8rem", fontWeight: "bold" }}>
                  ₹{totalExpenses.toLocaleString()}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        

        {/* Bar Chart for Daily Expenses */}
        <div className="my-4 p-3 shadow-sm rounded" style={{ backgroundColor: "#fff" }}>
          <h5 className="mb-3">Daily Expenses</h5>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dailyData}>
              <CartesianGrid stroke="#e0e0e0" strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="amount" fill="#007bff" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart for Category-wise Expenses */}
        <div className="my-4 p-3 shadow-sm rounded" style={{ backgroundColor: "#fff" }}>
          <h5 className="mb-3">Expenses by Category</h5>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Legend verticalAlign="bottom" height={36} />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Expenses Table */}
        <div className="my-4 p-3 shadow-sm rounded" style={{ backgroundColor: "#fff" }}>
          <h5 className="mb-3">Recent Expenses</h5>
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>Date</th>
                <th>Category</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {expenses.length === 0 ? (
                <tr>
                  <td colSpan="3" className="text-center text-muted">
                    No expenses added yet
                  </td>
                </tr>
              ) : (
                [...expenses]
                  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                  .map((exp, i) => (
                    <tr key={i}>
                      <td>{new Date(exp.date).toLocaleDateString()}</td>
                      <td>{exp.category}</td>
                      <td>₹{exp.amount}</td>
                    </tr>
                  ))
              )}
            </tbody>
          </Table>
        </div>
      </Container>
    </div>
  );
};

export default Dashboard;
