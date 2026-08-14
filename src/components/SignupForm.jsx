import React, { useState } from "react";
import { Button, Row, Col, Container, Form } from "react-bootstrap";

export default function SignupScreen() {
  // UserFields with Initial State
  const [FormValues, setFormValues] = useState({
    username: "",
    email: "",
    password: "",
    confirmpassword: "",
  });

  const [FormErrors, setFormErrors] = useState({
    username: "",
    email: "",
    password: "",
    confirmpassword: "",
  });

  // Form-validation
  const handleChange = (e) => {
    const { name, value } = e.target;
    const newValue = value;
    setFormValues({
      ...FormValues,
      [name]: newValue,
    });
    ValidateField(name, newValue);
  };

  // Display success validation
  const getValidationForm = (name) => {
    if (FormValues[name] === "") return "";
    return FormErrors[name] ? "is invalid" : "is-valid";
  };

  const ValidateField = (name, value) => {
    let erromsg = null;
    switch (name) {
      case "username":
        if (!value) {
          erromsg = "Username is required...!";
        }
        break;

      case "email":
        const emailregex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailregex.test(value)) {
          erromsg = "Invalid email format...!";
        }
        break;

      case "password":
        const passwordRegex =
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
        if (!passwordRegex.test(value)) {
          erromsg =
            "Use 8+ characters with uppercase, lowercase, number and special character.";
        }
        break;
      case "confirmpassword":
        if (value !== FormValues.password) {
          erromsg = "Password do not match..!!";
        }
        break;

      default:
        break;
    }

    setFormErrors({
      ...FormErrors,
      [name]: erromsg,
    });
  };

  const isFormValid = () => {
    return (
      Object.values(FormErrors).every((error) => error === null) &&
      Object.values(FormValues).every(
        (value) => value !== "" && value !== false,
      )
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isFormValid()) {
      alert("Registration Successful!");

      setFormValues({
        username: "",
        email: "",
        password: "",
        confirmpassword: "",
      });

      setFormErrors({
        username: "",
        email: "",
        password: "",
        confirmpassword: "",
      });
    }
  };

  return (
    <>
      <Container>
        <Row>
          <Col md="3"></Col>
          <Col
            md="6"
            className="mx-auto p-4 rounded-4 border border-light shadow-lg"
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.15)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
            }}
          >
            <Form onSubmit={handleSubmit}>
              <h3 className="text-center mt-3">Signup Here</h3>
              <Form.Group controlId="username">
                <Form.Label>Username</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter your username"
                  name="username"
                  value={FormValues.username}
                  onChange={handleChange}
                  isInvalid={!!FormErrors.username}
                  className={getValidationForm("username")}
                ></Form.Control>
                <Form.Control.Feedback type="invalid">
                  {FormErrors.username}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group controlId="email" className="mt-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter your email"
                  name="email"
                  value={FormValues.email}
                  onChange={handleChange}
                  isInvalid={!!FormErrors.email}
                  className={getValidationForm("email")}
                ></Form.Control>
                <Form.Control.Feedback type="invalid">
                  {FormErrors.email}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group controlId="pass1" className="mt-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Enter your password"
                  name="password"
                  value={FormValues.password}
                  onChange={handleChange}
                  isInvalid={!!FormErrors.password}
                  className={getValidationForm("password")}
                ></Form.Control>
                <Form.Control.Feedback type="invalid">
                  {FormErrors.password}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group controlId="pass1" className="mt-3">
                <Form.Label>Confirm Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Enter your Confirm password"
                  name="confirmpassword"
                  value={FormValues.confirmpassword}
                  onChange={handleChange}
                  isInvalid={!!FormErrors.confirmpassword}
                  className={getValidationForm("confirmpassword")}
                ></Form.Control>
                <Form.Control.Feedback type="invalid">
                  {FormErrors.confirmpassword}
                </Form.Control.Feedback>
              </Form.Group>

              <Button
                type="submit"
                className="mt-3"
                variant="success"
                disabled={!isFormValid()}
              >
                Register
              </Button>
            </Form>
          </Col>
          <Col md="3"></Col>
        </Row>
      </Container>
    </>
  );
}
