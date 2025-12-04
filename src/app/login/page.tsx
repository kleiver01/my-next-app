"use client";

import React, { useEffect } from "react";
import LoginForm from "@/components/loginForm";
import { useAuth } from "@/lib/clientAuth";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { session } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (session.isLoggedIn) router.push("/");
  }, [session.isLoggedIn, router]);

  return (
    <div className="login">
      <h1>Welcome to the LoginPage</h1>
      <LoginForm />
    </div>
  );
}