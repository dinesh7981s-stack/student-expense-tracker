// Load saved data
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let budget = localStorage.getItem("budget") || 0;

// Display budget on dashboard
if(document.getElementById("budgetDisplay")){
document.getElementById("budgetDisplay").innerText = "₹" + budget;
}

let chart;

// Set Monthly Budget
function setBudget(){

let budgetInput = document.getElementById("budgetInput").value;

if(budgetInput == ""){
alert("Please enter a budget amount");
return;
}

budget = Number(budgetInput);

localStorage.setItem("budget", budget);

document.getElementById("budgetDisplay").innerText = "₹" + budget;

displayExpenses();

}

// Add Expense
function addExpense(){

let name = document.getElementById("name").value;
let amount = document.getElementById("amount").value;
let category = document.getElementById("category").value;

if(name == "" || amount == ""){
alert("Please fill all fields");
return;
}

let expense = {
name: name,
amount: Number(amount),
category: category
};

expenses.push(expense);

// Save to local storage
localStorage.setItem("expenses", JSON.stringify(expenses));

// Clear input fields
document.getElementById("name").value = "";
document.getElementById("amount").value = "";

displayExpenses();

}

// Delete Expense
function deleteExpense(index){

expenses.splice(index, 1);

localStorage.setItem("expenses", JSON.stringify(expenses));

displayExpenses();

}

// Display Expenses in Table
function displayExpenses(){

let table = document.getElementById("expenseList");

if(!table) return;

table.innerHTML = "";

let total = 0;

// Loop through expenses
expenses.forEach((expense, index)=>{

let row = table.insertRow();

row.insertCell(0).innerText = expense.name;
row.insertCell(1).innerText = "₹" + expense.amount;
row.insertCell(2).innerText = expense.category;

let deleteBtn = document.createElement("button");

deleteBtn.innerText = "Delete";
deleteBtn.className = "btn btn-danger btn-sm";

deleteBtn.onclick = function(){
deleteExpense(index);
};

row.insertCell(3).appendChild(deleteBtn);

total += Number(expense.amount);

});

// Update total expense
if(document.getElementById("totalExpense")){
document.getElementById("totalExpense").innerText = "₹" + total;
}

// Calculate remaining balance
let remaining = budget - total;

if(document.getElementById("remainingBalance")){
document.getElementById("remainingBalance").innerText = "₹" + remaining;
}

// Budget warning
if(total > budget && budget > 0){

document.getElementById("budgetWarning").innerText =
"⚠ Warning: You have exceeded your monthly budget!";

}else{

document.getElementById("budgetWarning").innerText = "";

}

updateChart();

}

// Update Expense Chart
function updateChart(){

let categories = {
Food:0,
Travel:0,
Books:0,
Entertainment:0,
Others:0
};

// Calculate category totals
expenses.forEach(expense => {
categories[expense.category] += Number(expense.amount);
});

let labels = Object.keys(categories);
let data = Object.values(categories);

// Destroy old chart
if(chart){
chart.destroy();
}

// Create new chart
chart = new Chart(document.getElementById("expenseChart"), {

type: "pie",

data: {
labels: labels,
datasets: [{
data: data
}]
}

});

}

// Load data on page start
displayExpenses();