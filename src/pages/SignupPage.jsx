import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import InputField from "../components/InputField";
import RadioGroup from "../components/RadioGroup";
import Button from "../components/Button";

const initialValues = {
  fullName: "",
  phone: "",
  email: "",
  password: "",
  company: "",
  isAgency: "yes",
};

export default function SignupPage({ onCreateAccount }) {
  const navigate = useNavigate();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {
      fullName: values.fullName.trim() ? "" : "Full name is required.",
      phone: values.phone.trim() ? "" : "Phone number is required.",
      email: values.email.trim() ? "" : "Email address is required.",
      password: values.password.trim() ? "" : "Password is required.",
      isAgency: values.isAgency ? "" : "Please choose an option.",
    };

    setErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) {
      return;
    }

    onCreateAccount(values);
    navigate("/account");
  };

  return (
    <Layout>
      <div className="screen-content screen-content--signup">
        <h1 className="screen-title screen-title--signup">Create your PopX account</h1>

        <form className="signup-form" onSubmit={handleSubmit}>
          <div className="form-stack form-stack--signup">
            <InputField
              label="Full Name"
              name="fullName"
              value={values.fullName}
              onChange={handleChange}
              required
              error={errors.fullName}
            />
            <InputField
              label="Phone number"
              name="phone"
              type="tel"
              value={values.phone}
              onChange={handleChange}
              required
              error={errors.phone}
            />
            <InputField
              label="Email address"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              required
              error={errors.email}
            />
            <InputField
              label="Password"
              name="password"
              type="password"
              value={values.password}
              onChange={handleChange}
              required
              error={errors.password}
            />
            <InputField
              label="Company name"
              name="company"
              value={values.company}
              onChange={handleChange}
            />
            <RadioGroup
              label="Are you an Agency?"
              name="isAgency"
              value={values.isAgency}
              onChange={handleChange}
              error={errors.isAgency}
            />
          </div>

          <div className="signup-form__footer">
            <Button type="submit">Create Account</Button>
          </div>
        </form>
      </div>
    </Layout>
  );
}
