import { useState } from "react";
import { loginUser } from "../services/api";

export default function Login({ setToken }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [msg, setMsg] = useState("");

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    const response = await loginUser(form);
    if (response.includes("success")) {
      setToken("dummy-token"); // Replace with JWT if backend sends token
      setMsg("Login successful");
    } else {
      setMsg(response);
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <input name="username" placeholder="Username" onChange={handleChange} /><br/>
      <input name="password" type="password" placeholder="Password" onChange={handleChange} /><br/>
      <button onClick={handleSubmit}>Login</button>
      <p>{msg}</p>
    </div>
  );
}