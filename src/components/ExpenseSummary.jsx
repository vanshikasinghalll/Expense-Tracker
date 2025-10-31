import React, { useMemo } from 'react';

/**
 * ExpenseSummary shows total per category.
 * @param {{ totals: Record<string, number> }} props
 */
const ExpenseSummary = ({ totals }) => {
  const entries = useMemo(() => Object.entries(totals || {}), [totals]);

  // Always render the card; show an empty state when no data

  const grandTotal = entries.reduce((sum, [, v]) => sum + Number(v || 0), 0);

  return (
    <div className="card p-3 mb-4">
      <h5 className="mb-3">Total per Category</h5>
      {entries.length ? (
        <>
          <div className="row g-2">
            {entries.map(([k, v]) => (
              <div className="col-12 col-md-6 col-lg-4" key={k}>
                <div className="d-flex justify-content-between border rounded p-2">
                  <span>{k}</span>
                  <strong>₹{Number(v).toFixed(2)}</strong>
                </div>
              </div>
            ))}
          </div>
          <hr className="my-3" />
          <div className="d-flex justify-content-between">
            <span>Grand Total</span>
            <strong>₹{grandTotal.toFixed(2)}</strong>
          </div>
        </>
      ) : (
        <div className="text-center text-muted py-5">No expenses yet</div>
      )}
    </div>
  );
};

export default ExpenseSummary;


