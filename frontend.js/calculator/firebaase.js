// Import Firebase core and auth
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-analytics.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-auth.js";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCOnWbE-t0Kn1_B6CZeLGqMKZI8855XZAM",
  authDomain: "coders-cult.firebaseapp.com",
  projectId: "coders-cult",
  storageBucket: "coders-cult.firebasestorage.app",
  messagingSenderId: "167685396082",
  appId: "1:167685396082:web:678809963a80874a1e14eb",
  measurementId: "G-41RQCV2JXT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);

// 🟢 Signup
const signupForm = document.getElementById("signup-form");
if (signupForm) {
  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("signup-email").value;
    const password = document.getElementById("signup-password").value;

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      alert("Signup successful!");
      console.log("User:", userCredential.user);
    } catch (error) {
      alert("Signup failed: " + error.message);
    }
  });
}

// 🔵 Login
const loginForm = document.getElementById("login-form");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value;
    const password = document.getElementById("login-password").value;

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      alert("Login successful!");
      console.log("Logged in:", userCredential.user);
      // window.location.href = "/dashboard.html"; // optional
    } catch (error) {
      alert("Login failed: " + error.message);
    }
  });
}

// 🔴 Logout
const logoutBtn = document.getElementById("logout-btn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    try {
      await signOut(auth);
      alert("Logged out!");
    } catch (error) {
      alert("Logout failed: " + error.message);
    }
  });
}
