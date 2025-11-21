import React, { useEffect, useState } from "react";
import api from "../api/api";
import toast from "react-hot-toast";
import { TrashIcon } from "@heroicons/react/24/solid";

export default function ExpenseList() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const res = await api.get("/expenses");
      setExpenses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const del = async (id) => {
    try {
      await api.delete(`/expenses/${id}`);
      toast.success("Deleted");
        setExpenses(prev => prev.filter(e => e._id !== id))
    } catch (err) {
      toast.error("Failed");
    }
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow-lg border w-full max-w-4xl mx-auto">
      <h3 className="text-lg sm:text-xl font-bold mb-4 text-gray-800">
        Expense History
      </h3>

      {/* Table Wrapper */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px]  text-sm">
          <thead>
            <tr className="bg-gray-100 border-b">
              <th className="p-3 text-left font-semibold">Date</th>
              <th className="p-3 text-left font-semibold">Description</th>
              <th className="p-3 text-left font-semibold">Category</th>
              <th className="p-3 text-left font-semibold">Amount</th>
              <th className="p-3 text-left font-semibold">Action</th>
            </tr>
          </thead>

          <tbody>
            {expenses.map((e) => (
              <tr
                key={e._id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="p-3">
                  {new Date(e.date).toLocaleDateString()}
                </td>

                <td className="p-3">{e.description}</td>

                <td className="p-3">{e.category?.name}</td>

                <td className="p-3 font-semibold">₹{e.amount}</td>

                <td className="p-3">
                  <button
                    onClick={() => del(e._id)}
                    className="text-red-600 hover:text-red-800 transition"
                  >
                    <TrashIcon className="w-6 h-6" />
                  </button>
                </td>
              </tr>
            ))}

            {expenses.length === 0 && (
              <tr>
                <td
                  colSpan="5"
                  className="text-center p-4 text-gray-500"
                >
                  No expenses recorded yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
