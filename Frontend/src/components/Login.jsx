import axios from "axios";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css"; // Use a new CSS file or rename your old one

const Login = () => {
  const uname = useRef(null);
  const upwd = useRef(null);
  const navigate = useNavigate();

  const login = async () => {
    let { data } = await axios.post(`http://localhost:8000/login`, {
      username: uname.current.value,
      password: upwd.current.value,
    });
    data === "Login Successful" ? navigate("/dashboard") : navigate("/error");
  };

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={(e) => e.preventDefault()}>
        <h2 className="login-title">Login</h2>
        <input
          type="text"
          ref={uname}
          placeholder="Enter Username"
          className="login-input"
        />
        <input
          type="password"
          ref={upwd}
          placeholder="Enter Password"
          className="login-input"
        />
        <button onClick={login} className="login-button">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;





