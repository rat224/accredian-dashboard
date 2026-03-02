import React, { useState } from "react";
import { auth } from "./firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "firebase/auth";

function Login({ setUser }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Register new user
  const register = async () => {
    try {
      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

      setUser(userCredential.user.email);

      alert("Registered successfully");

    } catch (error) {
      alert(error.message);
    }
  };

  // Login existing user
  const login = async () => {
    try {

      const userCredential =
        await signInWithEmailAndPassword(
          auth,
          email,
          password
        );

      setUser(userCredential.user.email);

      alert("Login successful");

    } catch (error) {
      alert(error.message);
    }
  };

  return (

    <div className="login-container">

      <h2>Accredian Student Dashboard</h2>

      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
      />

      <button onClick={login}>
        Login
      </button>

      <button onClick={register}>
        Register
      </button>

    </div>

  );
}

export default Login;