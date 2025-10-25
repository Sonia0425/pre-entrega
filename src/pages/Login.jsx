import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const submit = async (e) => {
    e.preventDefault();
    await login({ email });
    navigate(from, { replace: true });
  };

  return (
    <div style={{ maxWidth: 480 }}>
      <h1>Login</h1>
      <form onSubmit={submit}>
        <label>Email</label>
        <input value={email} onChange={e => setEmail(e.target.value)} required />
        <button className="btn" type="submit">Entrar</button>
      </form>
    </div>
  );
}