import React, { useState } from "react";
import Login from "./Login";
import Dashboard from "./Dashboard";
import AddSubscription from "./Addsubscription";
import SubscriptionList from "./SubscriptionList";
import ExpenseSummary from "./ExpenseSummary";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [subscriptions, setSubscriptions] = useState([]);

  const addSubscription = (sub) => {
    setSubscriptions([...subscriptions, sub]);
  };

  const deleteSubscription = (id) => {
    setSubscriptions(subscriptions.filter((sub) => sub.id !== id));
    
  };

  return (
    <div>
      {!isLoggedIn ? (
        <Login setIsLoggedIn={setIsLoggedIn} />
      ) : (
        <>
          <Dashboard />
          <AddSubscription addSubscription={addSubscription} />
          <SubscriptionList
            subscriptions={subscriptions}
            deleteSubscription={deleteSubscription}
          />
          <ExpenseSummary subscriptions={subscriptions} />
        </>
      )}
    </div>
  );
}

export default App;