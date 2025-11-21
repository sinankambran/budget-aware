import React, { useState, useEffect } from 'react'
import api from '../api/api'

export default function ExpenseForm({ onAdded }) {
  const [categories, setCategories] = useState([])
  const [category, setCategory] = useState('')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [description, setDescription] = useState('')

  useEffect(() => { fetchCats() }, [])

  const fetchCats = async () => {
    try {
      const res = await api.get('/categories')
      setCategories(res.data.data)
      if (res.data.data[0]) setCategory(res.data.data[0]._id)
    } catch (err) {
      console.error(err)
    }
  }

  const submit = async (e) => {
    e.preventDefault()
    try {
      const res = await api.post('/expenses', {
        
         categoryId: category,
        amount: Number(amount),
        date,
        description
      })
      setAmount('')
      setDescription('')
      setDate(new Date().toISOString().split('T')[0])
      if (onAdded) onAdded(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="bg-white p-5 rounded-xl shadow-lg border w-full max-w-xl mx-auto 
                    sm:px-8 sm:py-6 md:max-w-2xl lg:max-w-3xl">

      <h3 className="font-bold text-xl mb-4 text-gray-800 text-center sm:text-left">
        Add Expense
      </h3>

      <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">

        {/* Category */}
        <div className="col-span-1 sm:col-span-2 lg:col-span-1">
          <label className="text-sm font-semibold text-gray-600">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full p-2 mt-1 border rounded-md"
          >
            {categories.map(c => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>
        </div>

        {/* Amount */}
        <div>
          <label className="text-sm font-semibold text-gray-600">Amount</label>
          <input
            value={amount}
            onChange={e => setAmount(e.target.value)}
            placeholder="Amount"
            type="number"
            className="w-full p-2 mt-1 border rounded-md"
          />
        </div>

        {/* Date */}
        <div>
          <label className="text-sm font-semibold text-gray-600">Date</label>
          <input
            value={date}
            onChange={e => setDate(e.target.value)}
            type="date"
            className="w-full p-2 mt-1 border rounded-md"
          />
        </div>

        {/* Description */}
        <div className="sm:col-span-2">
          <label className="text-sm font-semibold text-gray-600">Description</label>
          <input
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Description"
            className="w-full p-2 mt-1 border rounded-md"
          />
        </div>

        {/* Button */}
        <div className="sm:col-span-2">
          <button className="w-full p-3 bg-blue-600 text-white rounded-lg 
                             hover:bg-blue-700 shadow font-semibold">
            Add Expense
          </button>
        </div>

      </form>
    </div>
  )
}
