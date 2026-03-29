import { useState } from "react";
import { registerUser } from "../services/api";

export default function Register() {
  const [form, setForm] = useState({
    username: "", name: "", password: "", gender: "", location: ""
  });
  const [msg, setMsg] = useState("");

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    const response = await registerUser(form);
    setMsg(response);
  };

  return (
    <div>
      <h2>Register</h2>
      <input name="username" placeholder="Username" onChange={handleChange} /><br/>
      <input name="name" placeholder="Name" onChange={handleChange} /><br/>
      <input name="password" type="password" placeholder="Password" onChange={handleChange} /><br/>
      <input name="gender" placeholder="Gender" onChange={handleChange} /><br/>
      <input name="location" placeholder="Location" onChange={handleChange} /><br/>
      <button onClick={handleSubmit}>Register</button>
      <p>{msg}</p>
    </div>
  );
}