import React, { useMemo, useState } from 'react';
import { toInputDate, fromInputDate } from '../utils/date';

/**
 * ExpenseForm allows adding a new expense.
 * @param {{ categories: string[], onAdd: Function }} props
 */
const ExpenseForm = ({ categories, onAdd }) => {
  const today = useMemo(() => toInputDate(new Date()), []);
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(categories?.[0] || 'Other');
  const [date, setDate] = useState(today);
  const [note, setNote] = useState('');

  /**
   * Handle add expense submission.
   * @param {React.FormEvent} e
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || Number.isNaN(Number(amount))) return;
    const payload = {
      amount: Number(amount),
      category,
      date: fromInputDate(date).toISOString(),
      note: note.trim() || undefined
    };
    onAdd?.(payload);
    setAmount('');
    setCategory(categories?.[0] || 'Other');
    setDate(today);
    setNote('');
  };

  return (
    <form className="card p-3 mb-4" onSubmit={handleSubmit}>
      <div className="row g-3 align-items-end">
        <div className="col-12 col-md-3">
          <label className="form-label">Amount</label>
          <input
            type="number"
            className="form-control"
            placeholder="0.00"
            min="0"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>
        <div className="col-12 col-md-3">
          <label className="form-label">Category</label>
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="col-12 col-md-3">
          <label className="form-label">Date</label>
          <input
            type="date"
            className="form-control"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>
        <div className="col-12 col-md-3">
          <label className="form-label">Note (optional)</label>
          <input
            type="text"
            className="form-control"
            placeholder="Description"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>
      </div>
      <div className="mt-3 text-end">
        <button type="submit" className="btn btn-primary">Add Expense</button>
      </div>
    </form>
  );
};

export default ExpenseForm;


