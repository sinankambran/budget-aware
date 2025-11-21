import React, { useEffect, useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Dashboard() {
  const [categories, setCategories] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const navigate = useNavigate();

  useEffect(() => {
    fetchCats();
    fetchBudgets();
  }, [month]);

  const fetchCats = async () => {
    try {
      const res = await api.get("/categories");
      setCategories(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchBudgets = async () => {
    try {
      const res = await api.get("/budgets?month=" + month);
      setBudgets(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-6xl mx-auto p-4 sm:p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>

          <input
            type="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="p-2 border rounded-md"
          />
        </div>

        {/* CATEGORY BUDGET CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10">
          {categories.map((cat) => {
            const b = budgets.find((x) => x.category._id === cat._id);
            const limit = b ? b.limit : null;

            return (
              <div
                key={cat._id}
                className="p-5 bg-white border rounded-xl shadow hover:shadow-lg transition"
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div
                      style={{ background: cat.color }}
                      className="w-5 h-5 rounded-md"
                    />
                    <div className="font-semibold text-gray-800">
                      {cat.name}
                    </div>
                  </div>

                  <div className="text-sm text-gray-500">
                    {limit ? `Limit: ₹${limit}` : "No budget"}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* EXPENSE LIST + ADD EXPENSE FORM */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ExpenseList />
          </div>

          <div className="w-full">
            <ExpenseForm
              onAdded={(res) => {
                if (res.withinBudget) toast.success("Within budget");
                else toast.error("Over budget");
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
