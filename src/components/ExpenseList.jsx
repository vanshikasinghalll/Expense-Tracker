import React from 'react';
import { toDisplayDate } from '../utils/date';

/**
 * ExpenseList shows a table of expenses and allows deletion.
 * @param {{ expenses: Array, onDelete: Function, containerStyle?: React.CSSProperties }} props
 */
const ExpenseList = ({ expenses, onDelete, containerStyle }) => {
  if (!expenses.length) {
    return <div className="alert alert-secondary">No expenses found.</div>;
  }

  return (
    <div className="table-responsive" style={containerStyle}>
      <table className="table table-striped align-middle">
        <thead>
          <tr>
            <th>Date</th>
            <th>Category</th>
            <th className="text-end">Amount</th>
            <th>Note</th>
            <th style={{ width: 80 }}></th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((e) => (
            <tr key={e.id}>
              <td>{toDisplayDate(e.date)}</td>
              <td>{e.category}</td>
              <td className="text-end">₹{Number(e.amount).toFixed(2)}</td>
              <td>{e.note || '-'}</td>
              <td>
                <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete?.(e.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ExpenseList;


