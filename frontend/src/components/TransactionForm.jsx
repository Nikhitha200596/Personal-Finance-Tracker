import React, { useState } from 'react';

export default function TransactionForm({ onSave }) {
  const [type, setType] = useState('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Other');
  const [note, setNote] = useState('');

  const submit = (e) => {
    e.preventDefault();
    onSave && onSave({ type, amount: Number(amount), category, note });
    setAmount('');
    setNote('');
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="flex gap-2">
        <select
          id="type"
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="p-2 border rounded w-1/3"
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <input
          id="amount"
          required
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount"
          className="p-2 border rounded flex-1"
        />
      </div>

      <input
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        placeholder="Category"
        className="w-full p-2 border rounded"
      />

      <input
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Note"
        className="w-full p-2 border rounded"
      />

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-semibold w-full shadow-md"
      >
        Save
      </button>
    </form>
  );
}
