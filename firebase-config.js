// Firebase SDK Import (Modular v10)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// আপনার LiSpo প্রজেক্টের কনফিগারেশন (apiKey-এর শেষের অংশটি আপনার Firebase Console থেকে মিলিয়ে নেবেন)
const firebaseConfig = {
  apiKey: "AIzaSyDtv4xG3Ok-oyqwNf-AJF2oBV6oeMy9rbU",
  authDomain: "lispo-2.firebaseapp.com",
  projectId: "lispo-2",
  storageBucket: "lispo-2.firebasestorage.app",
  messagingSenderId: "523396272822",
  appId: "1:523396272822:web:9fc91b9508fd8df96bcc17",
  measurementId: "G-XKLK3FLFDV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getDatabase(app);
