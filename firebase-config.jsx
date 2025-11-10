// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB1e7Q1Ym4rB0ZFs8tSlm2adIwAGBYDvVk",
  authDomain: "finance-tracker-d648a.firebaseapp.com",
  projectId: "finance-tracker-d648a",
  storageBucket: "finance-tracker-d648a.firebasestorage.app",
  messagingSenderId: "217299718581",
  appId: "1:217299718581:web:af7bfafa71097858b1c9fc",
  measurementId: "G-KK56X1V5S0",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
