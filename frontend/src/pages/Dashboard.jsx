import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import TransactionForm from "../components/TransactionForm";
import api, { setToken } from "../services/api";

export default function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("pft_token");
    if (!token) return navigate("/login");
    setToken(token);
  }, [navigate]);

  const handleSaveTransaction = async (data) => {
    try {
      await api.post("/transactions", data);
      alert("✅ Transaction saved!");
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("❌ Failed to save transaction");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md border border-gray-300">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
          Add Transaction
        </h1>
        <TransactionForm onSave={handleSaveTransaction} /> {/* ✅ Pass handler */}
        <div className="mt-6 text-center">
          <button
            onClick={() => navigate("/transactions")}
            className="px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors duration-300 font-semibold"
          >
            Display Transactions
          </button>
        </div>
      </div>
    </div>
  );
}
