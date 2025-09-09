<template>
  <div class="container">
    <h1>Fixed Income Expense Tracker</h1>
    <h2>Fixed Income: ₹{{ fixedIncome }}</h2>
    <h2>Balance: ₹{{ balance }}</h2>
    <div class="summary">
      <p>Total Expense: ₹{{ totalExpense }}</p>
    </div>

    <h3>{{ editingId ? 'Edit Expense' : 'Add Expense' }}</h3>
    <input v-model="text" placeholder="Expense description" />
    <input v-model="amount" type="number" placeholder="Enter amount" />
    <button @click="addOrUpdateExpense">
      {{ editingId ? 'Save Changes' : 'Add' }}
    </button>

    <h3>Expenses</h3>
    <ul>
      <li v-for="e in expenses" :key="e.id">
        {{ e.text }} - ₹{{ e.amount }}
        <button @click="startEditExpense(e)">Edit</button>
        <button @click="deleteExpense(e.id)">Delete</button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()
const text = ref('')
const amount = ref('')
const editingId = ref(null) 
const expenses = computed(() => store.getters.allExpenses)
const balance = computed(() => store.getters.balance)
const fixedIncome = computed(() => store.getters.fixedIncome)
const totalExpense = computed(() => store.getters.totalExpense)

function addOrUpdateExpense() {
  console.log('--- Add/Update Clicked ---')
  console.log('Current Mode:', editingId.value ? 'EDIT MODE' : 'ADD MODE')
  console.log('Text:', text.value)
  console.log('Amount:', amount.value)

  if (!text.value || !amount.value) {
    console.log('Missing text or amount → Action cancelled')
    return
  }

  if (editingId.value) {
    console.log('Updating expense with ID:', editingId.value)
    store.dispatch('editExpense', {
      id: editingId.value,
      text: text.value,
      amount: Math.abs(parseFloat(amount.value))
    })
    console.log('Expense updated → Switching back to ADD mode')
    editingId.value = null
  } else {
    console.log('Adding new expense')
    store.dispatch('addExpense', {
      text: text.value,
      amount: Math.abs(parseFloat(amount.value))
    })
    console.log('New expense added')
  }

  console.log('Clearing input fields')
  text.value = ''
  amount.value = ''
}

function deleteExpense(id) {
  console.log('Deleting expense with ID:', id)
  store.dispatch('deleteExpense', id)
}

function startEditExpense(expense) {
  console.log('--- Edit Button Clicked ---')
  console.log('Selected expense:', expense)
  text.value = expense.text
  amount.value = expense.amount
  editingId.value = expense.id
  console.log('Form populated for editing, ID set to:', editingId.value)
}
</script>

<style>
.container {
  max-width: 500px;
  margin: 40px auto;
  font-family: Arial, sans-serif;
}
.summary {
  display: flex;
  justify-content: space-between;
  margin: 10px 0;
}
button {
  margin-top: 10px;
}
</style>
