import React, { useEffect, useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar";
import { TrashIcon } from "@heroicons/react/24/solid"; // DELETE ICON

export default function CategoriesPage() {
  const [cats, setCats] = useState([]);
  const [name, setName] = useState("");
  const [color, setColor] = useState("#6366F1");

  useEffect(() => {
    fetchCats();
  }, []);

  const fetchCats = async () => {
    try {
      const res = await api.get("/categories");
      setCats(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const add = async () => {
    if (!name.trim()) return;
    try {
      await api.post("/categories", { name, color });
      setName("");
      fetchCats();
    } catch (err) {
      console.error(err);
    }
  };

  const remove = async (id) => {
    try {
      await api.delete("/categories/" + id);
      fetchCats();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto p-4 sm:p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Categories</h2>

        {/* INPUT AREA */}
        <div className="mb-6 flex flex-col sm:flex-row gap-3 sm:gap-2">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Category name"
            className="p-3 border rounded-md flex-1"
          />

          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="p-2 border rounded-md w-16 h-12"
          />

          <button
            onClick={add}
            className="bg-green-600 text-white px-5 py-2 rounded-md hover:bg-green-700 transition"
          >
            Add
          </button>
        </div>

        {/* RESPONSIVE TABLE */}
        <div className="bg-white rounded-xl shadow overflow-x-auto">
          <table className="w-full min-w-[480px]">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 text-left font-semibold">Name</th>
                <th className="p-3 text-left font-semibold">Color</th>
                <th className="p-3 text-left font-semibold">Action</th>
              </tr>
            </thead>

            <tbody>
              {cats.map((c) => (
                <tr
                  key={c._id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="p-3">{c.name}</td>

                  <td className="p-3">
                    <div
                      style={{ background: c.color }}
                      className="w-6 h-6 rounded border"
                    />
                  </td>

                  <td className="p-3">
                    <button
                      onClick={() => remove(c._id)}
                      className="text-red-600 hover:text-red-800 transition"
                    >
                      <TrashIcon className="w-6 h-6" />
                    </button>
                  </td>
                </tr>
              ))}

              {cats.length === 0 && (
                <tr>
                  <td className="p-4 text-center text-gray-500" colSpan={3}>
                    No categories found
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
