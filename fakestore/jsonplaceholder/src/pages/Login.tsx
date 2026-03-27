import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [login, setLogin] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const handleSubmit = (e: any) =>{
    e.preventDefault()
    const storedUser = JSON.parse(localStorage.getItem("user") ?? "{}")
    if (storedUser && storedUser.email === login.email && storedUser.password === login.password){
        navigate('/dashboard')
    } else {
        alert("Invalid credentials")
    }
  }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h1>Login</h1>
        <p>Please enter your credentials to log in</p>
        <input
          type="text"
          placeholder="Email"
          onChange={(e) => setLogin({ ...login, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setLogin({ ...login, password: e.target.value })}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
