import React, { useEffect, useMemo, useState } from 'react';
import Home from './pages/Home';
import { ExpenseService } from './services/ExpenseService';
import { getDefaultCategories } from './utils/categories';

/**
 * Root App component that initializes categories and provides
 * top-level container for the Home page.
 * @returns {JSX.Element}
 */
const App = () => {
  const [categories] = useState(getDefaultCategories());

  // Initialize any necessary storage keys on first mount
  useEffect(() => {
    ExpenseService.initialize();
  }, []);

  const service = useMemo(() => new ExpenseService('expenses'), []);

  return (
    <div className="bg-light min-vh-100">
      <div className="container py-4">
        <h1 className="mb-4 text-center">Expense Tracker</h1>
        <p className="text-center fst-italic text-muted mb-4">Track daily expenses</p>
        <Home categories={categories} service={service} />
      </div>
    </div>
  );
};

export default App;


