const addBtn = document.getElementById("add-btn");
const priceInput = document.getElementById("price");
const todayTotal = document.getElementById("today-total");
let total = 0;
addBtn.addEventListener("click" ,function() {
total = total + Number(priceInput.value);
  todayTotal.textContent = total;
});
