import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import InputField from "../components/InputField";
import Button from "../components/Button";

const initialValues = {
  email: "",
  password: "",
};

export default function LoginPage({ onLogin }) {
  const navigate = useNavigate();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const isValid = values.email.trim() && values.password.trim();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {
      email: values.email.trim() ? "" : "Email is required.",
      password: values.password.trim() ? "" : "Password is required.",
    };

    setErrors(nextErrors);

    if (nextErrors.email || nextErrors.password) {
      return;
    }

    onLogin({
      email: values.email,
    });
    navigate("/account");
  };

  return (
    <Layout>
      <div className="screen-content screen-content--auth">
        <h1 className="screen-title screen-title--auth">Signin to your PopX account</h1>
        <p className="screen-subtitle screen-subtitle--auth">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>

        <form className="form-stack form-stack--login" onSubmit={handleSubmit}>
          <InputField
            label="Email Address"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            placeholder="Enter email address"
            error={errors.email}
          />
          <InputField
            label="Password"
            name="password"
            type="password"
            value={values.password}
            onChange={handleChange}
            placeholder="Enter password"
            error={errors.password}
          />
          <Button type="submit" disabled={!isValid} className="button--offset-top">
            Login
          </Button>
        </form>
      </div>
    </Layout>
  );
}
