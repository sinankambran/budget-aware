import React, { useState } from "react";
import { LogOut, Wallet, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar({ onLogout }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Top Navbar */}
      <nav className="bg-blue-700 shadow-lg border-b border-blue-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Wallet className="w-8 h-8 text-white" />
            <span className="text-2xl font-bold text-white hidden sm:inline">
              BudgetWow
            </span>
            <span className="text-2xl font-bold text-white sm:hidden">BW</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 items-center text-white">
            <Link to="/" className="hover:text-blue-200">Dashboard</Link>
            <Link to="/reports" className="hover:text-blue-200">Reports</Link>
            <Link to="/categories" className="hover:text-blue-200">Categories</Link>
            <Link to="/budgets" className="hover:text-blue-200">Budgets</Link>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-3 py-2 rounded-lg"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsOpen(true)}
          >
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      {/* Mobile Sidebar Menu */}
      <div
        className={`fixed top-0 left-0 w-64 h-full bg-white shadow-lg z-50 transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex justify-between items-center p-4 border-b">
          <span className="text-xl font-bold">Menu</span>
          <button onClick={() => setIsOpen(false)}>
            <X size={28} />
          </button>
        </div>

        {/* Mobile Links */}
        <div className="flex flex-col px-4 py-6 text-gray-700 text-lg gap-4">
          <Link to="/" onClick={() => setIsOpen(false)}>Dashboard</Link>
          <Link to="/reports" onClick={() => setIsOpen(false)}>Reports</Link>
          <Link to="/categories" onClick={() => setIsOpen(false)}>Categories</Link>
          <Link to="/budgets" onClick={() => setIsOpen(false)}>Budgets</Link>

          <button
          
            onClick={() => {
              setIsOpen(false);
              onLogout={onLogout}
            }}
            
            className="flex items-center gap-2 bg-red-500 text-white px-3 py-2 rounded-lg"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </div>
    </>
  );
}
