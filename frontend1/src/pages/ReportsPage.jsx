import React, { useEffect, useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar";

export default function ReportsPage() {
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [report, setReport] = useState([]);

  useEffect(() => {
    fetchReport();
  }, [month]);

  const fetchReport = async () => {
    try {
      const res = await api.get("/reports/monthly?month=" + month);
      setReport(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Monthly Report</h2>

          <input
            type="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="p-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Table Section */}
        <div className="bg-white rounded-xl shadow p-4 overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-3 text-left text-gray-700 font-semibold">Category</th>
                <th className="p-3 text-left text-gray-700 font-semibold">Budget (₹)</th>
                <th className="p-3 text-left text-gray-700 font-semibold">Spent (₹)</th>
                <th className="p-3 text-left text-gray-700 font-semibold">
                  Remaining (₹)
                </th>
              </tr>
            </thead>

            <tbody>
              {report.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center p-4 text-gray-500">
                    No data found for this month
                  </td>
                </tr>
              ) : (
                report.map((r) => (
                  <tr
                    key={r.categoryId}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="p-3">{r.categoryName}</td>
                    <td className="p-3">₹{r.budget}</td>
                    <td className="p-3">₹{r.spent}</td>
                    <td
                      className={`p-3 font-semibold ${
                        r.remaining < 0 ? "text-red-600" : "text-green-600"
                      }`}
                    >
                      ₹{r.remaining}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
