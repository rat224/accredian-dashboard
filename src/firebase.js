// src/firebase.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyC3HbHZF9-KjUURHxg4azAmGLoGsBCb_ys",
  authDomain: "accredian-dashboard.firebaseapp.com",
  projectId: "accredian-dashboard",
  storageBucket: "accredian-dashboard.firebasestorage.app",
  messagingSenderId: "145342083318",
  appId: "1:145342083318:web:3efaceda48680d50b0fcd7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services
export const auth = getAuth(app);
export const db = getFirestore(app);