import { useEffect, useState } from "react";
import { Form, FormGroup, Label, Input, Button } from "reactstrap";
import { useNavigate } from "react-router-dom";

const initialForm = {
  email: "",
  password: "",
  terms: false,
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

export default function Login() {
  const [form, setForm] = useState(initialForm);

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const [isValid, setIsValid] = useState(false);

  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  useEffect(() => {
    const newErrors = {
      email: "",
      password: "",
    };

    if (form.email && !emailRegex.test(form.email)) {
      newErrors.email = "Geçerli bir email giriniz.";
    }

    if (form.password && !passwordRegex.test(form.password)) {
      newErrors.password =
        "Şifre en az 8 karakter, bir büyük harf, bir küçük harf ve bir rakam içermelidir.";
    }

    setErrors(newErrors);

    setIsValid(
      emailRegex.test(form.email) &&
        passwordRegex.test(form.password) &&
        form.terms,
    );
  }, [form]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!isValid) {
      return;
    }

    navigate("/success");
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <h1 className="text-center mb-4">Login</h1>

          <Form onSubmit={handleSubmit}>
            <FormGroup>
              <Label for="email">Email</Label>

              <Input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
              />

              {errors.email && (
                <p className="text-danger error-message" role="alert">
                  {errors.email}
                </p>
              )}
            </FormGroup>

            <FormGroup>
              <Label for="password">Password</Label>

              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
              />

              {errors.password && (
                <p className="text-danger error-message">{errors.password}</p>
              )}
            </FormGroup>

            <FormGroup check className="mb-3">
              <Input
                id="terms"
                name="terms"
                type="checkbox"
                checked={form.terms}
                onChange={handleChange}
              />

              <Label check htmlFor="terms">
                Şartları kabul ediyorum
              </Label>
            </FormGroup>

            <Button type="submit" color="primary" disabled={!isValid}>
              Login
            </Button>
          </Form>
        </div>
      </div>
    </div>
  );
}
