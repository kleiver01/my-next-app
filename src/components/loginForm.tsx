"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/clientAuth";

const LoginForm = () => {
  const { login } = useAuth();
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = await login(username, password);
    if (res?.error) {
      setError(res.error);
      return;
    }
    router.push("/");
  };

  return (
    <form onSubmit={onSubmit}>
      <input value={username} onChange={(e) => setUsername(e.target.value)} type="text" name="username" required placeholder="username" />
      <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" name="password" required placeholder="password" />
      <button>Login</button>
      {error && <p>{error}</p>}
    </form>
  );
};

export default LoginForm;