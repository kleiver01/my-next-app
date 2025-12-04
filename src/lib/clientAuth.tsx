"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { SessionData, defaultSession } from "@/lib";

type AuthContextType = {
  session: SessionData;
  login: (username: string, password?: string) => Promise<{ error?: string } | undefined>;
  logout: () => void;
  togglePremium: () => void;
  updateUsername: (username: string) => void;
};

const STORAGE_KEY = "my-next-app-session";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function readSessionFromStorage(): SessionData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultSession };
    return JSON.parse(raw) as SessionData;
  } catch {
    return { ...defaultSession };
  }
}

function writeSessionToStorage(s: SessionData) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  } catch {}
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<SessionData>({ ...defaultSession });

  useEffect(() => {
    const s = readSessionFromStorage();
    setSession(s);
  }, []);

  useEffect(() => {
    writeSessionToStorage(session);
  }, [session]);

  const login = async (username: string) => {
    // For demo parity with server, accept only the default username 'kevin'
    if (!username || username !== "kevin") {
      return { error: "Wrong Credentials!" };
    }

    const newSession: SessionData = {
      ...session,
      isLoggedIn: true,
      userId: "1",
      username,
    };
    setSession(newSession);
    return undefined;
  };

  const logout = () => {
    const s = { ...defaultSession };
    setSession(s);
    writeSessionToStorage(s);
  };

  const togglePremium = () => {
    setSession((prev) => {
      const next = { ...prev, isPro: !prev.isPro };
      writeSessionToStorage(next);
      return next;
    });
  };

  const updateUsername = (username: string) => {
    setSession((prev) => {
      const next = { ...prev, username };
      writeSessionToStorage(next);
      return next;
    });
  };

  return (
    <AuthContext.Provider value={{ session, login, logout, togglePremium, updateUsername }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
