import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
  });
  
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    localStorage.setItem("user", JSON.stringify(user));
    
    alert("Registration successful! Redirecting to login...");
    
    navigate("/login");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Register</h1>
      <p>Please fill in the form to create an account</p>
      
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Username"
            value={user.username}
            onChange={(e) => setUser({ ...user, username: e.target.value })}
            required
          />
        </div><br />

        <div>
          <input
            type="email" 
            placeholder="Email"
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
            required
          />
        </div><br />

        <div>
          <input
            type="password"
            placeholder="Password"
            value={user.password}
            onChange={(e) => setUser({ ...user, password: e.target.value })}
            required
          />
        </div><br />

        <button type="submit" style={{ cursor: 'pointer' }}>
          Register Now
        </button>
      </form>
    </div>
  );
};

export default Register;