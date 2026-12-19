// Firebase SDK Import (Modular v10)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// আপনার LiSpo প্রজেক্টের কনফিগারেশন (apiKey-এর শেষের অংশটি আপনার Firebase Console থেকে মিলিয়ে নেবেন)
const firebaseConfig = {
  apiKey: "AIzaSyCwqyyj3qm0lr0jPD-Cb-_uDuguQ1vs16c",
  authDomain: "lispo-us.firebaseapp.com",
  projectId: "lispo-us",
  storageBucket: "lispo-us.firebasestorage.app",
  messagingSenderId: "1041884930018",
  appId: "1:1041884930018:web:c5635fb323273d4c4be3bb",
  measurementId: "G-K5VXRH42M8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getDatabase(app);
