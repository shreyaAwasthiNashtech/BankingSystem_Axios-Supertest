import React, { useEffect, useState } from "react";
import { getAccount, transfer } from "../services/bankingService";

const Dashboard = () => {
  const [balance, setBalance] = useState<number>(0);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  const fetchAccount = async () => {
    try {
      const data = await getAccount();
      setBalance(data.balance);
    } catch {
      alert("Failed to load account");
    }
  };

  const handleTransfer = async () => {
    try {
        setLoading(true);
        await transfer(1000);
        await fetchAccount();
    } catch {
      alert("Transfer failed");
    }
    finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  useEffect(() => {
    fetchAccount();
  }, []);

  return (
    <div className="container">
      <h2>🏦 Smart Banking Dashboard</h2>

      <div className="info-box">
        <strong>Auth Token:</strong>
        <div>{token}</div>
      </div>

      <h3 style={{ marginTop: "20px" }}>
        Balance: ₹ {balance}
      </h3>

      <button
        className="secondary-btn"
        onClick={handleTransfer}
        disabled={loading}
      >
        {loading ? "Processing..." : "Transfer ₹1000"}
      </button>

      <button
        className="danger-btn"
        onClick={handleLogout}
      >
        Logout
      </button>
    </div>
  );
};

export default Dashboard;