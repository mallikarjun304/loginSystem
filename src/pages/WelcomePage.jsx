import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import Button from "../components/Button";

export default function WelcomePage() {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="screen-content screen-content--welcome">
        <h1 className="screen-title screen-title--welcome">Welcome to PopX</h1>
        <p className="screen-subtitle screen-subtitle--welcome">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>

        <div className="button-stack button-stack--welcome">
          <Button onClick={() => navigate("/signup")}>Create Account</Button>
          <Button variant="secondary" onClick={() => navigate("/login")}>
            Already Registered? Login
          </Button>
        </div>
      </div>
    </Layout>
  );
}
