"use client";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
      headers: { "Content-Type": "application/json" },
    });
    
    const data = await res.json();
    if (res.ok) {
      alert("Login Success! Role: " + data.role);
    } else {
      alert("Login Failed");
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">Login</h1>
      <input className="border block my-2" type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input className="border block my-2" type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
      <button className="bg-blue-500 text-white p-2" onClick={handleLogin}>Login</button>
    </div>
  );
}