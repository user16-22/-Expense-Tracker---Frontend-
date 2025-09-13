import React, { useState } from "react";
import { Card, Container } from "react-bootstrap";
import Login from "./Login";
import Signup from "./Signup";

const Register = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
      <Card className="p-4 shadow" style={{ width: "400px" }}>
        {isLogin ? (
          <Login onSwitch={() => setIsLogin(false)} />
        ) : (
          <Signup onSwitch={() => setIsLogin(true)} />
        )}
      </Card>
    </Container>
  );
};

export default Register;
