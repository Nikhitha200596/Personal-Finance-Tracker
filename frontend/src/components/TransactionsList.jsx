// src/components/TransactionList.jsx
import React from 'react';

export default function TransactionList({ transactions }) {
  if (!transactions.length) return <p>No transactions yet.</p>;
  return (
    <ul className="mt-4 space-y-2">
      {transactions.map(t => (
        <li key={t._id}>
          {t.type} - {t.amount} - {t.category} - {t.note}
        </li>
      ))}
    </ul>
  );
}
