import React, { useState } from "react";
import { Modal, Tab, Nav, Form, Button } from "react-bootstrap";

export default function AuthModal({ show, onHide }) {
  const [key, setKey] = useState("login");

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now just close - replace with real auth logic
    onHide();
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>{key === "login" ? "Login" : "Sign Up"}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Tab.Container activeKey={key} onSelect={(k) => setKey(k)}>
          <Nav variant="tabs" className="mb-3">
            <Nav.Item>
              <Nav.Link eventKey="login">Login</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link eventKey="signup">Sign Up</Nav.Link>
            </Nav.Item>
          </Nav>
          <Tab.Content>
            <Tab.Pane eventKey="login">
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-2">
                  <Form.Label>Username or Email</Form.Label>
                  <Form.Control required placeholder="Email or username" />
                </Form.Group>
                <Form.Group className="mb-2">
                  <Form.Label>Password</Form.Label>
                  <Form.Control required type="password" placeholder="Password" />
                </Form.Group>
                <div className="d-grid">
                  <Button variant="danger" type="submit">Login</Button>
                </div>
              </Form>
            </Tab.Pane>
            <Tab.Pane eventKey="signup">
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-2">
                  <Form.Label>Name</Form.Label>
                  <Form.Control required placeholder="Full Name" />
                </Form.Group>
                <Form.Group className="mb-2">
                  <Form.Label>Email</Form.Label>
                  <Form.Control required type="email" placeholder="Email" />
                </Form.Group>
                <Form.Group className="mb-2">
                  <Form.Label>Password</Form.Label>
                  <Form.Control required type="password" placeholder="Password" />
                </Form.Group>
                <div className="d-grid">
                  <Button variant="danger" type="submit">Create account</Button>
                </div>
              </Form>
            </Tab.Pane>
          </Tab.Content>
        </Tab.Container>
      </Modal.Body>
    </Modal>
  );
}
