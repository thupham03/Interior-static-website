const searchInput = document.getElementById("searchBox");
const clearButton = document.getElementById("clearButton");

searchInput.addEventListener("input", () => {
  if (searchInput.value.trim() !== "") {
    clearButton.classList.remove("d-none");
  } else {
    clearButton.classList.add("d-none");
  }
});

clearButton.addEventListener("click", (e) => {
  e.preventDefault(); // Ngăn link nhảy
  searchInput.value = "";
  clearButton.classList.add("d-none");
  searchInput.focus();
});

///

document.addEventListener("DOMContentLoaded", function () {
  const hamburgerBtn = document.querySelector(".hamburger-menu");
  const mobileMenu = document.querySelector(".mobile-menu-overlay");
  const closeButton = document.querySelector(".mob-menu-close");
  const hasSubmenuItems = document.querySelectorAll(".mob-has-submenu");

  function openMobileMenu() {
    if (hamburgerBtn) {
      hamburgerBtn.classList.add("active"); // Hamburger animation
    }
    mobileMenu.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeMobileMenu() {
    if (hamburgerBtn) {
      hamburgerBtn.classList.remove("active"); // Reset hamburger animation
    }
    mobileMenu.classList.remove("active");
    document.body.style.overflow = "auto";

    hasSubmenuItems.forEach((item) => {
      item.classList.remove("active");
      const submenu = item.querySelector(".mob-submenu, .mob-sub-submenu");
      if (submenu) {
        submenu.classList.remove("active");
      }
    });
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener("click", function () {
      if (mobileMenu.classList.contains("active")) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  if (closeButton) {
    closeButton.addEventListener("click", function () {
      closeMobileMenu();
    });
  }

  hasSubmenuItems.forEach((item) => {
    const link = item.querySelector("a");

    if (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();

        item.classList.toggle("active");

        const submenu = item.querySelector(".mob-submenu, .mob-sub-submenu");
        if (submenu) {
          submenu.classList.toggle("active");
        }
      });
    }
  });

  if (mobileMenu) {
    mobileMenu.addEventListener("click", function (e) {
      if (e.target === mobileMenu) {
        closeMobileMenu();
      }
    });
  }

  window.addEventListener("resize", function () {
    if (window.innerWidth > 768) {
      closeMobileMenu();
    }
  });
});

const myCartTrigger = document.getElementById("cart-trigger");
const myCartOverlay = document.getElementById("myCartOverlay");
const myCartCloseBtn = document.getElementById("myCartCloseBtn");

myCartTrigger.addEventListener("click", function (e) {
  e.preventDefault();
  myCartOverlay.classList.add("is-open");
  document.body.style.overflow = "hidden"; // Prevent body scroll
});

// Close cart when clicking X button
myCartCloseBtn.addEventListener("click", function () {
  myCartOverlay.classList.remove("is-open");
  document.body.style.overflow = "auto"; // Restore body scroll
});

// Close cart when clicking overlay background
myCartOverlay.addEventListener("click", function (e) {
  if (e.target === myCartOverlay) {
    myCartOverlay.classList.remove("is-open");
    document.body.style.overflow = "auto";
  }
});

// Close cart with Escape key
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && myCartOverlay.classList.contains("is-open")) {
    myCartOverlay.classList.remove("is-open");
    document.body.style.overflow = "auto";
  }
});
