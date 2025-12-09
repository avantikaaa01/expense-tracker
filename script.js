let currentUser = localStorage.getItem("loggedInUser");

// Load user-specific expenses
let expenses = JSON.parse(localStorage.getItem("expenses_" + currentUser)) || [];
showExpenses();

function addExpense() {
  const name = document.getElementById("name").value;
  const amount = document.getElementById("amount").value;
  const category = document.getElementById("category").value;

  if (!name || !amount) {
    alert("Please fill all fields");
    return;
  }

  expenses.push({
    name,
    amount: Number(amount),
    category
  });

  // Save to user-specific storage
  localStorage.setItem("expenses_" + currentUser, JSON.stringify(expenses));

  document.getElementById("name").value = "";
  document.getElementById("amount").value = "";

  showExpenses();
}

function showExpenses() {
  const list = document.getElementById("list");
  list.innerHTML = "";

  let total = 0;

  expenses.forEach((exp, index) => {
    total += exp.amount;

    list.innerHTML += `
      <li>
        <strong>${exp.name} - ₹${exp.amount}</strong>
        <span class="category">Category: ${exp.category}</span>

        <button class="delete-btn" onclick="deleteExpense(${index})">Delete</button>
      </li>
    `;
  });

  document.getElementById("total").innerText = total;
}

function deleteExpense(index) {
  expenses.splice(index, 1);

  // Update per-user data
  localStorage.setItem("expenses_" + currentUser, JSON.stringify(expenses));

  showExpenses();
}
