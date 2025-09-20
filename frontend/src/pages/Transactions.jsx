import React, { useEffect, useState } from "react";
import api, { setToken } from "../services/api";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("pft_token");
    if (!token) return;
    setToken(token);

    const fetchTransactions = async () => {
      try {
        const res = await api.get("/transactions");
        setTransactions(res.data);
      } catch (err) {
        console.error(err.response?.data || err.message);
      }
    };
    fetchTransactions();
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-lg border border-gray-200">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">Transactions</h1>
        {transactions.length === 0 ? (
          <p className="text-center text-gray-600">No transactions found.</p>
        ) : (
          <ul className="space-y-3">
            {transactions.map((tx) => (
              <li key={tx._id} className="p-4 border rounded-lg shadow-sm flex justify-between bg-gray-50">
                <div>
                  <span className="font-semibold">{tx.type}</span> - ₹{tx.amount} <br />
                  <span className="text-gray-500 text-sm">{tx.category}</span>
                </div>
                <span className="text-gray-500 text-sm">{new Date(tx.date).toLocaleDateString()}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
