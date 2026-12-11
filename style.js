const balance=document.getElementById("balance-income");
const money_plus=document.getElementById("income");
const money_minus=document.getElementById("expense");
const list=document.getElementById("list");
const form=document.getElementById("form");
const text=document.getElementById("text");
const amount=document.getElementById("amount");

let transaction=JSON.parse(localStorage.getItem("transactions")) || [];

//Add Transaction
function AddTransaction(e) {
    e.preventDefault();

    const transactions={
        id: Date.now(),
        amount: +amount.value,
        text: text.value,
    }

    transaction.push(transactions);
    AddTransactionDOM(transactions);
    updateValues();
    updateLocalStorage();

    text.value="";
    amount.value="";
}

//Add to DOM
function AddTransactionDOM(transactions) {
    const sign= transactions.amount < 0 ? "-" : "+";
    const item= document.createElement("li");
    item.classList.add(transactions.amount< 0 ? "minus" : "plus");
    item.innerHTML=`
        ${transactions.text} <span>${sign}${Math.abs(transactions.amount)}</span>  
        <button onclick="removeTransaction(${transactions.id})">X</button>
        `
    ;
    list.appendChild(item);
}

//update balance, income and expense
function updateValues() {
    const amounts= transaction.map((t)=>t.amount);
    const total= amounts.reduce((previous, next)=> previous+next,0);
    const income= amounts.filter((item)=>item>0).reduce((previous, next)=> previous + next,0)
    .toFixed(2);
    const expense= (amounts.filter((item)=>item<0).reduce((previous, next)=>previous + next, 0) * -1)
    .toFixed(2);

    balance.innerText=`$${total}`;
    money_plus.innerText=`$${income}`;
    money_minus.innerText=`$${expense}`;
}

//removeTransaction
function removeTransaction(id) {
    transaction=transaction.filter((t)=>t.id !==id);
    updateLocalStorage();
    init();
}

//upadate localStorage
function updateLocalStorage() {
    localStorage.setItem("transactions", JSON.stringify(transaction));
}

//Init
function init() {
    list.innerHTML="";
    transaction.forEach(AddTransactionDOM);
    updateValues();
}

init();

form.addEventListener("submit", AddTransaction);
