"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/clientAuth";

export default function Navbar() {
  const { session, logout } = useAuth();
  const pathname = usePathname() || "/";

  const linkClass = (href: string) => {
    return pathname === href
      ? { fontWeight: 700, textDecoration: "underline", marginRight: 16 }
      : { marginRight: 16 };
  };

  return (
    <nav style={{ padding: 12 }}>
      <div style={{ display: "inline-block" }}>
        <Link href="/" style={linkClass("/")}>Homepage</Link>
        <Link href="/premium" style={linkClass("/premium")}>Premium</Link>
        <Link href="/profile" style={linkClass("/profile")}>Profile</Link>
        <Link href="/login" style={linkClass("/login")}>Login</Link>
      </div>
      {session.isLoggedIn && (
        <button style={{ marginLeft: 16 }} onClick={() => logout()}>
          Logout
        </button>
      )}
    </nav>
  );
}