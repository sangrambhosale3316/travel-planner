import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import axios from "axios";
import { v4 as uuidv4 } from "uuid";

export default function ExpenseTracker() {
  const [totalBudget, setTotalBudget] = useState(0);
  const [budgetInput, setBudgetInput] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [expenseTitle, setExpenseTitle] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [expenseCategory, setExpenseCategory] = useState("Hotel");
  const [transportType, setTransportType] = useState("Bus");
  const [userId, setUserId] = useState(null);
  const [budgetId, setBudgetId] = useState(null);
  const [city, setCity] = useState("");
  const [isUpdateMode, setIsUpdateMode] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const updatingBudgetId = queryParams.get("budgetId");

  useEffect(() => {
    const user = localStorage.getItem("user");
    const selectedCity = localStorage.getItem("selectedCity");
    if (selectedCity) setCity(selectedCity);

    if (!user) {
      navigate("/login");
    } else {
      const id = JSON.parse(user).id;
      setUserId(id);

      if (updatingBudgetId) {
        setIsUpdateMode(true);
        axios
          .get(`http://localhost:8080/expenses/budget/${updatingBudgetId}`)
          .then((res) => {
            const data = res.data;
            if (data && data.length > 0) {
              setBudgetId(updatingBudgetId);
              setTotalBudget(data[0].mainBudget);
              setBudgetInput(data[0].mainBudget);
              setExpenses(data); // Show existing expenses in list only
            }
          })
          .catch((err) => {
            console.error(err);
            alert("Failed to load budget data.");
          });
      }
    }
  }, [navigate, updatingBudgetId]);

  const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const savings = totalBudget - totalSpent;

  const handleAddExpense = (e) => {
    e.preventDefault();
    const parsedAmount = parseFloat(expenseAmount);
    if (parsedAmount > savings) {
      alert("Cannot add expense: exceeds remaining budget.");
      return;
    }
    if (!expenseTitle || isNaN(parsedAmount) || !expenseCategory) {
      alert("Please fill in all fields correctly.");
      return;
    }

    const categoryWithSub =
      expenseCategory === "Transport"
        ? `${expenseCategory} - ${transportType}`
        : expenseCategory;

    const newExpense = {
      budgetId: budgetId || uuidv4(),
      userId: userId,
      title: expenseTitle,
      category: categoryWithSub,
      amount: parsedAmount,
      mainBudget: totalBudget,
      totalSpent: totalSpent + parsedAmount,
      savings: savings - parsedAmount,
      city: city,
    };

    setExpenses([...expenses, newExpense]);
    setExpenseTitle("");
    setExpenseAmount("");
    setExpenseCategory("Hotel");
    setTransportType("Bus");
  };

  const handleSaveAllExpenses = async () => {
    if (!userId || !budgetId) {
      alert("User or budget ID not found!");
      return;
    }
    if (expenses.length === 0) {
      alert("No expenses to save!");
      return;
    }

    const payload = {
      userId: userId,
      budgetId: budgetId,
      mainBudget: parseFloat(budgetInput),
      expenses: expenses,
      city: city,
    };

    try {
      if (isUpdateMode) {
        await axios.put("http://localhost:8080/expenses/", payload);
        alert("Budget updated successfully!");
      } else {
        await axios.post("http://localhost:8080/expenses/", payload);
        alert("Budget created successfully!");
      }
      localStorage.setItem("budgetId", budgetId);
      navigate("/budgets");
    } catch (error) {
      console.error(error);
      alert("Failed to save expenses.");
    }
  };

  return (
    <>
      <Navbar />
      <div className="container py-5 mt-4">
        <h1 className="text-center mb-4">Travel Expense Tracker</h1>

        <div className="card mb-4 shadow-sm">
          <div className="card-body">
            <h4 className="card-title mb-3">
              {isUpdateMode ? "Update Budget" : "Set Your Budget"}
            </h4>
            <div className="input-group mb-2">
              <span className="input-group-text">₹</span>
              <input
                type="number"
                className="form-control"
                placeholder="e.g., 50000"
                value={budgetInput}
                onChange={(e) => setBudgetInput(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="card mb-4 shadow-sm">
          <div className="card-body">
            <h4 className="card-title mb-3">
              {isUpdateMode ? "Add New Expense" : "Add Expense"}
            </h4>
            <form onSubmit={handleAddExpense}>
              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Expense title"
                  value={expenseTitle}
                  onChange={(e) => setExpenseTitle(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3 input-group">
                <span className="input-group-text">₹</span>
                <input
                  type="number"
                  className="form-control"
                  placeholder="0.00"
                  value={expenseAmount}
                  onChange={(e) => setExpenseAmount(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <select
                  className="form-select mb-2"
                  value={expenseCategory}
                  onChange={(e) => setExpenseCategory(e.target.value)}
                  required
                >
                  <option value="Hotel">🏨 Hotel</option>
                  <option value="Transport">🚕 Transport</option>
                  <option value="Accommodation">🏨 Accommodation</option>
                  <option value="Shopping">🛍️ Shopping</option>
                  <option value="Entertainment">🎟️ Entertainment</option>
                  <option value="Other">Misc</option>
                </select>
                {expenseCategory === "Transport" && (
                  <select
                    className="form-select"
                    value={transportType}
                    onChange={(e) => setTransportType(e.target.value)}
                    required
                  >
                    <option value="Bus">🚌 Bus</option>
                    <option value="Flight">✈️ Flight</option>
                    <option value="Train">🚆 Train</option>
                  </select>
                )}
              </div>
              <button type="submit" className="btn btn-primary w-100">
                Add Expense
              </button>
            </form>
          </div>
        </div>

        <div className="card shadow-sm">
          <div className="card-body">
            <h4 className="card-title mb-3">Expense List</h4>
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {expenses.map((exp, index) => (
                    <tr key={index}>
                      <td>{exp.title}</td>
                      <td>{exp.category}</td>
                      <td>₹{exp.amount.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <th colSpan="2" className="text-end">
                      Total Spent:
                    </th>
                    <th>₹{totalSpent.toFixed(2)}</th>
                  </tr>
                  <tr>
                    <th colSpan="2" className="text-end">
                      Balance:
                    </th>
                    <th>₹{savings.toFixed(2)}</th>
                  </tr>
                </tfoot>
              </table>
            </div>
            <button
              className="btn btn-success w-100 mt-3 mb-2"
              onClick={handleSaveAllExpenses}
              disabled={expenses.length === 0 || !budgetInput}
            >
              {isUpdateMode ? "Update and Finish" : "Save and Finish"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
