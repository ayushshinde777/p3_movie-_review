// Firebase.js
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyA0mjq4Py5JONAdf6CAu32V92RLKqMUNqU",
  authDomain: "p1feedbackapp-c0cd9.firebaseapp.com",
  databaseURL: "https://p1feedbackapp-c0cd9-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "p1feedbackapp-c0cd9",
  storageBucket: "p1feedbackapp-c0cd9.firebasestorage.app",
  messagingSenderId: "318232367878",
  appId: "1:318232367878:web:5c2d659bf37d524e23c487"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Get Realtime Database
const db = getDatabase(app);

export default db;
