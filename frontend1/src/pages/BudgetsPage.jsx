import React, { useEffect, useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar";

export default function BudgetsPage() {
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [cats, setCats] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [limits, setLimits] = useState({}); // store budget limits safely

  useEffect(() => {
    fetchCats();
    fetchBudgets();
  }, [month]);

  const fetchCats = async () => {
    try {
      const res = await api.get("/categories");
      setCats(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchBudgets = async () => {
    try {
      const res = await api.get("/budgets?month=" + month);
      setBudgets(res.data.data);

      // Load existing limits into state
      const mapped = {};
      res.data.data.forEach((b) => {
        mapped[b.category._id] = b.limit;
      });
      setLimits(mapped);
    } catch (err) {
      console.error(err);
    }
  };

  const setFor = async (categoryId, limit) => {
    try {
      await api.post("/budgets", { categoryId, month, limit });
      fetchBudgets();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto p-4 sm:p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-5">
          <h2 className="text-2xl font-bold text-gray-800">Budgets</h2>

          <input
            type="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="p-2 border rounded-md"
          />
        </div>

        {/* Table Card */}
        <div className="bg-white rounded-xl shadow p-4 overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="bg-gray-100 border-b">
                <th className="p-3 text-left font-semibold">Category</th>
                <th className="p-3 text-left font-semibold">Limit</th>
                <th className="p-3 text-left font-semibold">Action</th>
              </tr>
            </thead>

            <tbody>
              {cats.map((c) => (
                <tr key={c._id} className="border-b hover:bg-gray-50 transition">
                  <td className="p-3">{c.name}</td>

                  {/* Budget Input */}
                  <td className="p-3">
                    <input
                      type="number"
                      value={limits[c._id] ?? 0}
                      onChange={(e) =>
                        setLimits({
                          ...limits,
                          [c._id]: e.target.value,
                        })
                      }
                      className="p-2 border rounded-md w-24"
                    />
                  </td>

                  {/* Save Button */}
                  <td className="p-3">
                    <button
                      onClick={() =>
                        setFor(c._id, Number(limits[c._id] ?? 0))
                      }
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                    >
                      Save
                    </button>
                  </td>
                </tr>
              ))}

              {cats.length === 0 && (
                <tr>
                  <td colSpan="3" className="text-center p-4 text-gray-500">
                    No categories found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
