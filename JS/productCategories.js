(function () {
  const buttons = document.querySelectorAll(".btn");
  const storeBlocks = document.querySelectorAll(".block1");

  buttons.forEach((button) => {
    button.addEventListener("click", (e) => {
      e.preventDefault();
      const filter = e.target.dataset.filter;

      storeBlocks.forEach((block1) => {
        if (filter === "all") {
          block1.style.display = "block";
        } else {
          if (block1.classList.contains(filter)) {
            block1.style.display = "block";
          } else {
            block1.style.display = "none";
          }
        }
      });
    });
  });
})();