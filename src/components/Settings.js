// src/components/Settings.js
import React, { useState, useEffect } from "react";
import { Form, Card, Row, Col, Button, Container } from "react-bootstrap";

const Settings = () => {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    currency: "INR",
  });

  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    if (storedUser) {
      setProfile(JSON.parse(storedUser));
    }
  }, []);

  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <div style={{ marginLeft: "240px", padding: "20px" }}>
    <Container fluid className="p-4 m-5"> {/* Add padding around content */}
      <h3 className="mb-4">Settings</h3>

      <Row>
        {/* Profile Settings */}
        <Col md={6}>
          <Card className="mb-4 shadow-sm p-3"> {/* Padding inside card */}
            <Card.Body>
              <h5 className="mb-3"> Profile Information</h5>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleProfileChange}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleProfileChange}
                    disabled
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Currency</Form.Label>
                  <Form.Select
                    name="currency"
                    value={profile.currency}
                    onChange={handleProfileChange}
                  >
                    <option value="INR">₹ INR</option>
                    <option value="USD">$ USD</option>
                    <option value="EUR">€ EUR</option>
                  </Form.Select>
                </Form.Group>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Logout Button */}
      <div className="mt-3">
        <Button variant="danger" onClick={handleLogout}>
          Logout
        </Button>
      </div>
    </Container>
    </div>
  );
};

export default Settings;
