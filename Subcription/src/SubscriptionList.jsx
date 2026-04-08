import React from "react";

function SubscriptionList({ subscriptions, deleteSubscription }) {
  return (
    <table border="1" cellPadding="5" style={{ marginTop: "20px" }}>
      <thead>
        <tr>
          <th>Name</th>
          <th>Price</th>
          <th>Renewal Date</th>
          <th>Status</th>
          <th>Alert</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {subscriptions.length === 0 && ( 
          <tr>
            <td colSpan="6">No subscriptions added yet</td>
          </tr>
        )}
        {subscriptions.map((sub) => {
          const today = new Date();
          const renewal = new Date(sub.date);
          const diff = Math.ceil((renewal - today) / (1000 * 60 * 60 * 24));

          return (
            <tr key={sub.id}>
              <td>{sub.name}</td>
              <td>₹{sub.price}</td>
              <td>{sub.date}</td>
              <td>{sub.status}</td>
              <td>{diff <= 3 && diff >= 0 ? "⚠ Renewal Soon" : ""}</td>
              <td>
                <button onClick={() => deleteSubscription(sub.id)}>
                  Delete
                </button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export default SubscriptionList;