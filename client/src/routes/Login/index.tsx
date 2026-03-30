// src/routes/login.tsx
import { createFileRoute, useNavigate, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import styles from "./login.module.css";
import { useAuth } from "../../contexts/AuthContext";

export const Route = createFileRoute("/Login/")({
  component: Login,
});

function Login() {
  const {refresh} = useAuth()
  const navigate = useNavigate();
  const router = useRouter();
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/login`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      refresh()
      await router.invalidate();
      navigate({ to: "/", replace: true });
    }
  };

  return (
    <div className={styles.wrapper}>
      <h2>Sign In</h2>
      <form className={styles.container} onSubmit={handleLogin}>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}