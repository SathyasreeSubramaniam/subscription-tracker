import React from "react";

function ExpenseSummary({ subscriptions = [] }) {
  const total = subscriptions.reduce((sum, sub) => sum + Number(sub.price), 0);

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Monthly Expense Summary</h2>
      <p>Total Subscriptions: {subscriptions.length}</p>
      <p>Total Monthly Expense: ₹{total}</p>
    </div>
  );
}

export default ExpenseSummary;