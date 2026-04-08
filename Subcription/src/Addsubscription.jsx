import React, { useState } from "react";

function AddSubscription({ addSubscription }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const handleAdd = () => {
    if (!name || !price) {
      alert("Enter service name and price");
      return;
    }

    const newSub = {
      id: Date.now(),
      name,
      price,
      date: new Date().toISOString().split("T")[0],
      status: "Active",
    };

    addSubscription(newSub);
    setName("");
    setPrice("");
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Service Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default AddSubscription;