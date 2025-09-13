// src/store/useExpenseStore.js
import { create } from "zustand";
import axios from "axios";

const useExpenseStore = create((set, get) => ({
  expenses: [],

  // ✅ fetch all
  fetchExpenses: async () => {
    try {
      const res = await axios.get("http://localhost:7000/api/expenses");
      set({ expenses: res.data });
    } catch (err) {
      console.error("❌ Error fetching expenses:", err);
    }
  },

  // ✅ add new
  addExpense: async (expense) => {
    try {
      const res = await axios.post("http://localhost:7000/api/expenses", expense);
      set({ expenses: [...get().expenses, res.data] });
    } catch (err) {
      console.error("❌ Error adding expense:", err);
    }
  },

  // ✅ delete (future use)
  deleteExpense: async (id) => {
    try {
      await axios.delete(`http://localhost:7000/api/expenses/${id}`);
      set({ expenses: get().expenses.filter((exp) => exp.id !== id) });
    } catch (err) {
      console.error("❌ Error deleting expense:", err);
    }
  },
}));

export default useExpenseStore;
