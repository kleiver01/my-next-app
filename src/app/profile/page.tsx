"use client";

import React, { useState } from "react";
import { useAuth } from "@/lib/clientAuth";

export default function ProfilePage() {
  const { session, togglePremium, updateUsername } = useAuth();
  const [name, setName] = useState(session.username ?? "");

  if (!session.isLoggedIn) {
    return (
      <div className="notLogged">
        <h1>Profile</h1>
        <p>You must be logged in to view your profile.</p>
        <p>
          Please <a href="/login">log in</a> to continue.
        </p>
      </div>
    );
  }

  return (
    <div className="profile">
      <h1>Welcome to the ProfilePage</h1>
      <p>
        Welcome, <b>{session.username}</b>
      </p>
      <span>You are a <b>{session.isPro ? "Premium" : "Free"}</b> user</span>
      <div style={{ marginTop: 12 }}>
        <button onClick={() => togglePremium()}>{session.isPro ? "Cancel" : "Buy"} Premium</button>
      </div>

      <div style={{ marginTop: 12 }}>
        <input value={name} onChange={(e) => setName(e.target.value)} type="text" name="username" required placeholder={session.username ?? ""} />
        <button onClick={() => updateUsername(name)}>Update</button>
      </div>
    </div>
  );
}