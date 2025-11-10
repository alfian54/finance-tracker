// src/components/Register.jsx
import { useState } from "react";
import { createUserWithEmailAndPassword, updatePassword } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, setDoc } from "firebase/firestore";
import { hashPin } from "../utils/pin";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [pin, setPin] = useState("");
  const navigate = useNavigate();

  const register = async (e) => {
    e.preventDefault();
    if (pin.length !== 6 || !/^\d+$/.test(pin)) {
      return alert("PIN must be 6 digits");
    }

    try {
      // 1. Create user
      const userCred = await createUserWithEmailAndPassword(auth, email, pass);
      const user = userCred.user;

      // 2. Hash PIN
      const pinHash = await hashPin(pin);

      // 3. Save PIN hash
      await setDoc(doc(db, "users", user.uid, "pinHash"), { hash: pinHash });

      alert("Registered! You can now login with PIN.");
      navigate("/login");
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Register</h2>
        <form onSubmit={register}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password (for recovery)"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            required
          />
          <input
            type="text"
            inputMode="numeric"
            maxLength="6"
            placeholder="6-digit PIN"
            value={pin}
            onChange={(e) =>
              setPin(e.target.value.replace(/\D/g, "").slice(0, 6))
            }
            required
          />
          <button type="submit">Register</button>
        </form>
        <p style={{ textAlign: "center", marginTop: "1rem" }}>
          <Link to="/login">Already have account?</Link>
        </p>
      </div>
    </div>
  );
}
