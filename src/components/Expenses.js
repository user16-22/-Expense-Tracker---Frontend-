import React, { useState, useEffect, useCallback } from "react";
import { Table, Modal, Form, Button, Container } from "react-bootstrap";
import axios from "axios";

const Expenses = () => {
  const [expensesList, setExpensesList] = useState([]);
  const [show, setShow] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [formData, setFormData] = useState({
    date: "",
    category: "",
    amount: "",
    description: "",
  });
  const [receipt, setReceipt] = useState(null);

  // Fetch all expenses from backend
  const fetchExpenses = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:7000/expenses/list");
      setExpensesList(res.data);
    } catch (err) {
      console.error("Error fetching expenses:", err);
    }
  }, []);

  useEffect(() => {
    fetchExpenses();
  }, [fetchExpenses]);

  // Handle file upload
  const handleFileChange = useCallback((e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setReceipt(reader.result);
      reader.readAsDataURL(file);
    }
  }, []);

  // Add or update expense
  const handleSave = useCallback(async () => {
    try {
      if (editingExpense) {
        // Update expense
        await axios.put(`http://localhost:7000/expenses/${editingExpense.id}`, {
          ...formData,
          amount: Number(formData.amount),
          receipt,
        });
      } else {
        // Add new expense
        await axios.post("http://localhost:7000/expenses", {
          ...formData,
          amount: Number(formData.amount),
          receipt,
        });
      }

      setShow(false);
      setEditingExpense(null);
      setFormData({ date: "", category: "", amount: "", description: "" });
      setReceipt(null);
      fetchExpenses();
    } catch (err) {
      console.error("Error saving expense:", err);
    }
  }, [editingExpense, formData, receipt, fetchExpenses]);

  // Edit an expense
  const handleEdit = (expense) => {
    setEditingExpense(expense);
    setFormData({
      date: expense.date,
      category: expense.category,
      amount: expense.amount,
      description: expense.description,
    });
    setReceipt(expense.receipt || null);
    setShow(true);
  };

  // Delete an expense
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this expense?")) {
      try {
        await axios.delete(`http://localhost:7000/expenses/${id}`);
        fetchExpenses();
      } catch (err) {
        console.error("Failed to delete expense:", err);
      }
    }
  };

  return (
    <div style={{ marginLeft: "240px", padding: "20px" }}>
    <Container fluid className="p-4"> {/* Add padding to container */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4>Expenses</h4>
        <Button onClick={() => setShow(true)}>+ Add Expense</Button>
      </div>

      <div className="shadow-sm rounded p-3 mb-4" style={{ backgroundColor: "#fff" }}>
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Amount (₹)</th>
              <th>Description</th>
              <th>Receipt</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {expensesList.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center text-muted py-3">
                  No expenses yet. Add one!
                </td>
              </tr>
            ) : (
              expensesList.map((exp) => (
                <tr key={exp.id}>
                  <td>{exp.date}</td>
                  <td>{exp.category}</td>
                  <td>{exp.amount}</td>
                  <td>{exp.description || "-"}</td>
                  <td>
                    {exp.receipt ? (
                      <a href={exp.receipt} target="_blank" rel="noreferrer">
                        View Receipt
                      </a>
                    ) : (
                      "-"
                    )}
                  </td>
                  <td>
                    <Button
                      variant="warning"
                      size="sm"
                      onClick={() => handleEdit(exp)}
                      className="me-2"
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(exp.id)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      </div>

      {/* Modal for Add/Edit */}
      <Modal
        show={show}
        onHide={() => {
          setShow(false);
          setEditingExpense(null);
        }}
      >
        <Modal.Header closeButton>
          <Modal.Title>{editingExpense ? "Edit Expense" : "Add Expense"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Date</Form.Label>
              <Form.Control
                type="date"
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Select
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
              >
                <option value="">Select category</option>
                <option value="Food">Food</option>
                <option value="Transport">Transport</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Shopping">Shopping</option>
                <option value="Bills">Bills</option>
                <option value="Rent">Rent</option>
                <option value="Others">Others</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Amount (₹)</Form.Label>
              <Form.Control
                type="number"
                value={formData.amount}
                onChange={(e) =>
                  setFormData({ ...formData, amount: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description (optional)</Form.Label>
              <Form.Control
                type="text"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Upload Receipt (optional)</Form.Label>
              <Form.Control type="file" accept="image/*" onChange={handleFileChange} />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => {
              setShow(false);
              setEditingExpense(null);
            }}
          >
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSave}>
            {editingExpense ? "Update Expense" : "Save Expense"}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
    </div>
  );
};

export default Expenses;
