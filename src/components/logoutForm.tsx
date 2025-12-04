"use client";

import React from "react";
import { useAuth } from "@/lib/clientAuth";

const LogoutForm = () => {
  const { logout } = useAuth();
  return (
    <button onClick={() => logout()}>logout</button>
  );
};

export default LogoutForm;