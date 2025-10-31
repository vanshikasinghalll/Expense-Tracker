import React, { useEffect, useMemo, useState } from 'react';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';
import ExpenseSummary from '../components/ExpenseSummary';
import ChartComponent from '../components/ChartComponent';
import { toInputDate } from '../utils/date';

/**
 * Home page that composes the Expense Tracker features.
 * @param {{ categories: string[], service: any }} props
 */
const Home = ({ categories, service }) => {
  const [allExpenses, setAllExpenses] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  // Load initial expenses
  useEffect(() => {
    setAllExpenses(service.getAll());
  }, [service]);

  /**
   * Add a new expense via service and refresh list.
   * @param {Object} payload
   */
  const handleAdd = (payload) => {
    const created = service.add(payload);
    // Append to state without reloading everything
    setAllExpenses((prev) => [...prev, created]);
  };

  /**
   * Delete an expense and refresh list.
   * @param {string} id
   */
  const handleDelete = (id) => {
    service.remove(id);
    // Optimistically update source list
    setAllExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  /** Reset filters */
  const resetFilters = () => {
    setCategoryFilter('');
    setFrom('');
    setTo('');
    // All expenses already in state; filtered list recomputes automatically
  };

  // Derive filtered list reactively (auto-applies on any change)
  const filteredExpenses = useMemo(() => {
    const fromTime = from ? new Date(from).getTime() : Number.NEGATIVE_INFINITY;
    const toTime = to ? new Date(to).getTime() : Number.POSITIVE_INFINITY;
    return allExpenses.filter((e) => {
      const t = new Date(e.date).getTime();
      const matchCat = categoryFilter ? e.category === categoryFilter : true;
      const matchFrom = t >= fromTime;
      const matchTo = t <= toTime;
      return matchCat && matchFrom && matchTo;
    });
  }, [allExpenses, categoryFilter, from, to]);

  const totals = useMemo(() => service.totalsByCategory(filteredExpenses), [service, filteredExpenses]);

  // Show all by default; user can set dates if desired

  return (
    <>
      <div className="row g-4 mb-4">
        <div className="col-12 col-md-6">
          <div className="card p-3 h-100">
            <h5 className="mb-3">Add Expense</h5>
            <ExpenseForm categories={categories} onAdd={handleAdd} />
          </div>
        </div>
        <div className="col-12 col-md-6">
          <div className="card p-3 h-100">
            <h5 className="mb-3">Filters</h5>
            <div className="row g-3 align-items-end">
              <div className="col-12">
                <label className="form-label">Category</label>
                <select
                  className="form-select"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                >
                  <option value="">All</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="col-6">
                <label className="form-label">From</label>
                <input
                  type="date"
                  className="form-control"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                />
              </div>
              <div className="col-6">
                <label className="form-label">To</label>
                <input
                  type="date"
                  className="form-control"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                />
              </div>
              <div className="col-12 text-end">
                <button className="btn btn-outline-secondary" onClick={resetFilters}>Clear Filters</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4 mb-4">
        <div className="col-12 col-md-6">
          <ChartComponent totals={totals} />
        </div>
        <div className="col-12 col-md-6">
          <ExpenseSummary totals={totals} />
        </div>
      </div>

      <div className="card p-2">
        <h5 className="px-2 pt-2">Expenses</h5>
        <ExpenseList
          expenses={filteredExpenses}
          onDelete={handleDelete}
          containerStyle={{ maxHeight: 480, overflowY: 'auto' }}
        />
      </div>
    </>
  );
};

export default Home;


