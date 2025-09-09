import { createStore } from 'vuex'

export default createStore({
  state: {
    fixedIncome: 10000, 
    expenses: [] 
  },
  mutations: {
    ADD_EXPENSE(state, expense) {
      state.expenses.push(expense)
    },
    DELETE_EXPENSE(state, id) {
      state.expenses = state.expenses.filter(e => e.id !== id)
    },
    EDIT_EXPENSE(state, updatedExpense) {
    const index = state.expenses.findIndex(e => e.id === updatedExpense.id);
    if (index !== -1) {
      state.expenses[index] = ({ ...state.expenses[index], ...updatedExpense });
    }
  }
  },
  actions: {
    addExpense({ commit }, expense) {
      commit('ADD_EXPENSE', { id: Date.now(), ...expense })
    },
    deleteExpense({ commit }, id) {
      commit('DELETE_EXPENSE', id)
    },
    editExpense({commit},id){
      commit('EDIT_EXPENSE', id)
    }
  },
  getters: {
    allExpenses: (state) => state.expenses,
    totalExpense: (state) =>
      state.expenses.reduce((acc, e) => acc + Math.abs(e.amount), 0),
    balance: (state, getters) =>
      state.fixedIncome - getters.totalExpense,
    fixedIncome: (state) => state.fixedIncome
  }
})



