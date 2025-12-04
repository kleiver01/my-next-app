"use client";

import React from "react";
import { AuthProvider } from "@/lib/clientAuth";

export default function ClientProviders({ children }: { children: React.ReactNode }) {
  return <AuthProvider>{children}</AuthProvider>;
}
