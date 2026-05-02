import axios from "axios";
import React, { useEffect, useState } from "react";

const Input = () => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  const API_URL = "http://localhost:3000/items";

  const totalSpent = expenses.reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const fetchExpenses = async () => {
    try {
      let response = await axios.get(API_URL);
      setExpenses(response.data);
    } catch (error) {
      console.error("Fetch failed:", error);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleAddExpense = async () => {
    try {
      if (!title || !amount) {
        alert("Please enter both an item name and an amount");
        return;
      }
      const newExpense = { title, amount };
      let response = await axios.post(API_URL, newExpense);
      if (response.status === 201) {
        setTitle("");
        setAmount("");
        fetchExpenses();
      }
    } catch (error) {
      alert("Failed to add expense");
    }
  };

  const handleDeleteExpense = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchExpenses();
    } catch (error) {
      alert("Delete failed");
    }
  };

  const handleUpdateExpense = async () => {
    try {
      const updatedData = { title, amount };
      let response = await axios.put(`${API_URL}/${editId}`, updatedData);
      if (response.status === 200) {
        fetchExpenses();
        setIsEditing(false);
        setEditId(null);
        setTitle("");
        setAmount("");
      }
    } catch (error) {
      alert("Update failed");
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          {/* Input Section */}
          <div className="input-group mb-4 shadow-sm">
            <input 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
              type="text" 
              className="form-control w-50" 
              placeholder="What did you buy?" 
            />
            <input 
              value={amount} 
              onChange={(e) => setAmount(e.target.value)} 
              type="number" 
              className="form-control" 
              placeholder="Amount $" 
            />
            {isEditing ? (
              <button onClick={handleUpdateExpense} className="btn btn-warning px-4">Update</button>
            ) : (
              <button onClick={handleAddExpense} className="btn btn-primary px-4">Add</button>
            )}
          </div>

          <h5 className="mb-3">Recent Transactions</h5>
          <ul className="list-group shadow-sm">
            {expenses.length > 0 ? (
              <>
                {expenses.map((item) => (
                  <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                      <span className="fw-bold">{item.title}</span>
                      <span className="text-muted ms-2">(${Number(item.amount).toFixed(2)})</span>
                    </div>
                    <div className="btn-group">
                      <button
                        onClick={() => {
                          setTitle(item.title);
                          setAmount(item.amount);
                          setIsEditing(true);
                          setEditId(item.id);
                        }}
                        className="btn btn-sm btn-outline-secondary"
                      >
                        Edit
                      </button>
                      <button onClick={() => handleDeleteExpense(item.id)} className="btn btn-sm btn-outline-danger">
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
                {/* Total moved to the end of the list */}
                <li className="list-group-item list-group-item-secondary d-flex justify-content-between align-items-center">
                  <span className="fw-bold text-uppercase">Total Spent</span>
                  <span className="fw-bold text-success">${totalSpent.toFixed(2)}</span>
                </li>
              </>
            ) : (
              <li className="list-group-item text-center text-muted py-4">No expenses found. Start by adding one above!</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Input;