import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import axios from "axios";

export default function BudgetList() {
  const [budgets, setBudgets] = useState([]);
  const [userId, setUserId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      navigate("/login");
    } else {
      const id = JSON.parse(user).id;
      setUserId(id);
      fetchBudgets(id);
    }
  }, [navigate]);

  const fetchBudgets = async (id) => {
    try {
      const res = await axios.get(`http://localhost:8080/expenses/user/${id}`);

      const grouped = res.data.reduce((acc, exp) => {
        const key = exp.budgetId || exp.mainBudget + "-" + exp.createdDate;
        if (!acc[key]) acc[key] = { ...exp, expenses: [] };
        acc[key].expenses.push({ title: exp.title, category: exp.category });
        return acc;
      }, {});

      setBudgets(Object.values(grouped));
    } catch (err) {
      console.error(err);
      alert("Failed to fetch budgets.");
    }
  };

  const handleClearBudget = async (budget) => {
    if (!window.confirm("Are you sure you want to delete this budget?")) return;

    try {
      await axios.delete(
        `http://localhost:8080/expenses/budget/${budget.budgetId || budget.id}`
      );
      fetchBudgets(userId);
      alert("Budget deleted successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to delete budget.");
    }
  };

  return (
    <>
      <Navbar />
      <div className="container py-5 mt-4">
        <h1 className="text-center mb-4">Your Budgets</h1>
        <div className="table-responsive">
          <table className="table table-hover table-bordered">
            <thead className="table-dark">
              <tr>
                <th>Budget Date</th>
                <th>Main Budget</th>
                <th>Total Spent</th>
                <th>Balance</th>
                <th>Expenses</th>
                <th>Destination</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {budgets.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center">
                    No budgets found.
                  </td>
                </tr>
              ) : (
                budgets.map((budget, idx) => (
                  <tr key={idx}>
                    <td>{budget.createdDate || "N/A"}</td>
                    <td>₹{budget.mainBudget?.toFixed(2) || 0}</td>
                    <td>₹{budget.totalSpent?.toFixed(2) || 0}</td>
                    <td>₹{budget.savings?.toFixed(2) || 0}</td>
                    <td>
                      {budget.expenses && budget.expenses.length > 0
                        ? budget.expenses
                            .map((e) => `${e.category} – ${e.title}`)
                            .join(", ")
                        : "-"}
                    </td>
                    <td>{budget.city || "N/A"}</td>
                    <td>
                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() =>
                            navigate(
                              `/expense-tracker?budgetId=${budget.budgetId}`
                            )
                          }
                        >
                          Update
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleClearBudget(budget)}
                        >
                          Clear
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
