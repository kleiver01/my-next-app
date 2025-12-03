"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoutForm from "./logoutForm";
import React from "react";

export default function NavbarClient({ session }: { session: { isLoggedIn: boolean; username: string | null } }) {
  const pathname = usePathname() || "/";

  const linkClass = (href: string) => {
    return pathname === href
      ? { fontWeight: 700, textDecoration: "underline", marginRight: 16 }
      : { marginRight: 16 };
  };

  return (
    <div style={{ display: 'inline-block' }}>
      <Link href="/" style={linkClass('/') }>
        Homepage
      </Link>
      <Link href="/premium" style={linkClass('/premium') }>
        Premium
      </Link>
      <Link href="/profile" style={linkClass('/profile') }>
        Profile
      </Link>
      <Link href="/login" style={linkClass('/login') }>
        Login
      </Link>
    </div>
  );
}
