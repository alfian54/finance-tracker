// src/components/PinLogin.jsx
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { comparePin } from "../utils/pin";
import { Link } from "react-router-dom";

export default function PinLogin() {
  const [email, setEmail] = useState("");
  const [pin, setPin] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async (e) => {
    e.preventDefault();
    if (pin.length !== 6) return alert("Enter 6-digit PIN");

    setLoading(true);
    try {
      // 1. Try password login first (in case user uses password as PIN)
      try {
        await signInWithEmailAndPassword(auth, email, pin);
        return;
      } catch (_) {}

      // 2. Fetch PIN hash
      const usersSnap = await db
        .collection("users")
        .where("email", "==", email)
        .limit(1)
        .get();
      if (usersSnap.empty) throw new Error("User not found");

      const userDoc = usersSnap.docs[0];
      const pinDoc = await getDoc(doc(db, "users", userDoc.id, "pinHash"));
      if (!pinDoc.exists()) throw new Error("PIN not set");

      const { hash } = pinDoc.data();
      const match = await comparePin(pin, hash);
      if (!match) throw new Error("Wrong PIN");

      // 3. Sign in with password (we stored it during register)
      // We need to get password? → NO: Use Firebase custom token or re-auth
      // SIMPLE WAY: Force user to set password = PIN during register
      await signInWithEmailAndPassword(auth, email, pin);
    } catch (err) {
      alert("Login failed: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>PIN Login</h2>
        <form onSubmit={login}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            inputMode="numeric"
            maxLength="6"
            placeholder="6-digit PIN"
            value={pin}
            onChange={(e) =>
              setPin(e.target.value.replace(/\D/g, "").slice(0, 6))
            }
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? "Checking..." : "Login"}
          </button>
        </form>
        <p style={{ textAlign: "center", marginTop: "1rem" }}>
          <Link to="/login">Use Password</Link> |{" "}
          <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}
