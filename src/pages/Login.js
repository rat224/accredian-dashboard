import React, { useState } from "react";

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "firebase/auth";

import { auth } from "../firebase";

export default function Login() {

  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const login = async ()=>{

    await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

  };

  const register = async ()=>{

    await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

  };

  return(

    <div>

      <h2>Login</h2>

      <input
      placeholder="email"
      onChange={(e)=>setEmail(e.target.value)}
      />

      <input
      placeholder="password"
      type="password"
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