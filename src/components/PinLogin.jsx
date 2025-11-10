import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { Link } from "react-router-dom";

export default function PinLogin() {
  const [email, setEmail] = useState("");
  const [pin, setPin] = useState("");

  const login = async (e) => {
    e.preventDefault();
    if (pin.length !== 6) return alert("PIN must be 6 digits");
    try {
      await signInWithEmailAndPassword(auth, email, pin);
    } catch (err) {
      alert("Invalid PIN");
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
          <button type="submit">Login</button>
        </form>
        <p style={{ textAlign: "center", marginTop: "1rem" }}>
          <Link to="/login">Use Password</Link>
        </p>
      </div>
    </div>
  );
}
