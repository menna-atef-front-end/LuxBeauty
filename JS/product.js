// Image Gallery
function myfunction(smallImg) {
    var fullImg = document.getElementById("big");
    fullImg.src = smallImg.src;
}
//  Increase And Decrease
const btnMinus = document.getElementById("btn-minus");
const btnPlus = document.getElementById("btn-plus");
const qtyInput = document.getElementById("qty");

btnPlus.addEventListener("click", () => {
  let current = parseInt(qtyInput.value) || 1;
  qtyInput.value = current + 1;
});

btnMinus.addEventListener("click", () => {
  let current = parseInt(qtyInput.value) || 1;
  if (current > 1) {
    qtyInput.value = current - 1;
  }
});
