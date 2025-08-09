document.querySelectorAll(".delivery-links-name").forEach((item) => {
  item.addEventListener("click", function () {
    this.classList.toggle("active");
  });
});

const links = document.querySelectorAll(".delivery-link-item a");

links.forEach((link) => {
  link.addEventListener("click", function () {
    links.forEach((l) => l.classList.remove("active"));
    this.classList.add("active");
  });
});
