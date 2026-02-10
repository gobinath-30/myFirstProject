import React from "react";
import Button from "react-bootstrap/esm/Button";
import { useNavigate, useParams } from "react-router-dom";

const Login = () => {
  let { newUser } = useParams();
  let navigate = useNavigate();

  let handleNavigate = () => {
    navigate("/");
  };

  return (
    <div>
      Login - {newUser}
      <Button variant="primary" onClick={handleNavigate}>
        Home
      </Button>
    </div>
  );
};

export default Login;
