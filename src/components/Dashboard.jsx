import { useState, useEffect } from "react";
import { signOut } from "firebase/auth";
import { auth, db } from "../firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  doc,
} from "firebase/firestore";
import EntryForm from "./EntryForm";
import FinanceChart from "./Chart";

const formatRp = (n) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(n);

const downloadCSV = (entries) => {
  const csv =
    "Type,Name,Amount,Date\n" +
    entries
      .map(
        (e) =>
          `${e.type},${e.name},${e.amount},${new Date(e.date).toLocaleString(
            "id-ID"
          )}`
      )
      .join("\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `finance-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
};

export default function Dashboard() {
  const [entries, setEntries] = useState([]);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  const user = auth.currentUser;
  const colRef = collection(db, "users", user.uid, "entries");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);
    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  useEffect(() => {
    const unsub = onSnapshot(colRef, (snap) => {
      const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setEntries(data.sort((a, b) => b.date.localeCompare(a.date)));
    });
    return unsub;
  }, []);

  const addEntry = async (entry) => await addDoc(colRef, entry);
  const removeEntry = async (id) => {
    if (confirm("Delete?"))
      await deleteDoc(doc(db, "users", user.uid, "entries", id));
  };

  const sums = entries.reduce((a, e) => {
    a[e.type] = (a[e.type] || 0) + e.amount;
    return a;
  }, {});

  return (
    <div className="container">
      <header>
        <h2>My Finance</h2>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <button
            onClick={() => downloadCSV(entries)}
            style={{ background: "#28a745", fontSize: "0.8rem" }}
          >
            Export
          </button>
          <button
            onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
            style={{ fontSize: "0.8rem" }}
          >
            {theme === "light" ? "Dark" : "Light"}
          </button>
          <button onClick={() => signOut(auth)} style={{ fontSize: "0.8rem" }}>
            Logout
          </button>
        </div>
      </header>

      {!isOnline && (
        <div
          style={{
            background: "#ff9800",
            color: "white",
            padding: "0.5rem",
            borderRadius: "8px",
            textAlign: "center",
            fontSize: "0.9rem",
          }}
        >
          Offline — Sync when online
        </div>
      )}

      <div className="summary">
        <div>
          Cash
          <br />
          {formatRp(sums.cash || 0)}
        </div>
        <div>
          E-Wallet
          <br />
          {formatRp(sums.ewallet || 0)}
        </div>
        <div>
          Stocks
          <br />
          {formatRp(sums.stock || 0)}
        </div>
        <div>
          Invest
          <br />
          {formatRp(sums.investment || 0)}
        </div>
      </div>

      <EntryForm onAdd={addEntry} />
      <FinanceChart entries={entries} />

      <div className="card">
        <h3>Recent ({entries.length})</h3>
        <ul>
          {entries.slice(0, 10).map((e) => (
            <li key={e.id}>
              <span>
                <strong>{e.type.toUpperCase()}</strong> – {e.name}
                <br />
                <small>
                  {formatRp(e.amount)} •{" "}
                  {new Date(e.date).toLocaleDateString("id-ID")}
                </small>
              </span>
              <button className="danger" onClick={() => removeEntry(e.id)}>
                ×
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
