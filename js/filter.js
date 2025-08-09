document.addEventListener("DOMContentLoaded", function () {
  const dropdownToggle = document.getElementById("sortDropdown");
  const dropdownItems = document.querySelectorAll(".dropdown-item");

  if (!dropdownToggle) {
    return;
  }

  dropdownItems.forEach((item) => {
    item.addEventListener("click", function (e) {
      e.preventDefault();

      const selectedValue = this.getAttribute("data-value");

      if (selectedValue) {
        dropdownToggle.textContent = `Sort by: ${selectedValue}`;

        const dropdown = bootstrap.Dropdown.getInstance(dropdownToggle);
        if (dropdown) {
          dropdown.hide();
        } else {
          console.warn("Dropdown instance not found, manual hide attempted.");
          const dropdownMenu = dropdownToggle.nextElementSibling;
          if (
            dropdownMenu &&
            dropdownMenu.classList.contains("dropdown-menu")
          ) {
            dropdownMenu.classList.remove("show");
          }
        }
        const customEvent = new CustomEvent("sortChange", {
          detail: { value: selectedValue },
        });
        document.dispatchEvent(customEvent);
      }
    });
  });
});

const minRange = document.getElementById("minRange");
const maxRange = document.getElementById("maxRange");
const minPrice = document.getElementById("minPrice");
const maxPrice = document.getElementById("maxPrice");
const progress = document.querySelector(".price-range-progress");

// Initialize
updateInputs();
updateProgress();

// Event listeners
minRange.addEventListener("input", () => {
  if (parseInt(minRange.value) > parseInt(maxRange.value)) {
    minRange.value = maxRange.value;
  }
  updateInputs();
  updateProgress();
});

maxRange.addEventListener("input", () => {
  if (parseInt(maxRange.value) < parseInt(minRange.value)) {
    maxRange.value = minRange.value;
  }
  updateInputs();
  updateProgress();
});

function updateInputs() {
  minPrice.value = "$" + parseInt(minRange.value).toLocaleString();
  maxPrice.value = "$" + parseInt(maxRange.value).toLocaleString();
}

function updateProgress() {
  const minVal = parseInt(minRange.value);
  const maxVal = parseInt(maxRange.value);
  const minPercent = (minVal / 8000) * 100;
  const maxPercent = (maxVal / 8000) * 100;

  progress.style.left = minPercent + "%";
  progress.style.width = maxPercent - minPercent + "%";
}

// Allow manual input editing
minPrice.addEventListener("click", () => {
  minPrice.readOnly = false;
  minPrice.select();
});

maxPrice.addEventListener("click", () => {
  maxPrice.readOnly = false;
  maxPrice.select();
});

minPrice.addEventListener("blur", () => {
  minPrice.readOnly = true;
  let value = minPrice.value.replace(/[$,]/g, "");
  if (!isNaN(value) && value !== "") {
    value = Math.max(0, Math.min(8000, parseInt(value)));
    minRange.value = value;
    updateInputs();
    updateProgress();
  } else {
    updateInputs();
  }
});

maxPrice.addEventListener("blur", () => {
  maxPrice.readOnly = true;
  let value = maxPrice.value.replace(/[$,]/g, "");
  if (!isNaN(value) && value !== "") {
    value = Math.max(0, Math.min(8000, parseInt(value)));
    maxRange.value = value;
    updateInputs();
    updateProgress();
  } else {
    updateInputs();
  }
});

minPrice.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    minPrice.blur();
  }
});

maxPrice.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    maxPrice.blur();
  }
});

// const minRange = document.getElementById("minRange");
// const maxRange = document.getElementById("maxRange");
// const minPrice = document.getElementById("minPrice");
// const maxPrice = document.getElementById("maxPrice");
// const progress = document.querySelector(".price-range-progress");

// // Initialize
// updateInputs();
// updateProgress();
// renderProducts(products); // Hiển thị tất cả sản phẩm khi trang tải

// // Event listeners cho thanh trượt
// minRange.addEventListener("input", () => {
//   if (parseInt(minRange.value) > parseInt(maxRange.value)) {
//     minRange.value = maxRange.value;
//   }
//   updateInputs();
//   updateProgress();
//   filterProducts(); // Lọc sản phẩm
// });

// maxRange.addEventListener("input", () => {
//   if (parseInt(maxRange.value) < parseInt(minRange.value)) {
//     maxRange.value = minRange.value;
//   }
//   updateInputs();
//   updateProgress();
//   filterProducts(); // Lọc sản phẩm
// });

// // Cho phép chỉnh sửa ô nhập
// minPrice.addEventListener("click", () => {
//   minPrice.readOnly = false;
//   minPrice.select();
// });

// maxPrice.addEventListener("click", () => {
//   maxPrice.readOnly = false;
//   maxPrice.select();
// });

// minPrice.addEventListener("blur", () => {
//   minPrice.readOnly = true;
//   let value = minPrice.value.replace(/[$,]/g, "");
//   if (!isNaN(value) && value !== "") {
//     value = Math.max(0, Math.min(8000, parseInt(value)));
//     minRange.value = value;
//     updateInputs();
//     updateProgress();
//     filterProducts(); // Lọc sản phẩm
//   } else {
//     updateInputs();
//   }
// });

// maxPrice.addEventListener("blur", () => {
//   maxPrice.readOnly = true;
//   let value = maxPrice.value.replace(/[$,]/g, "");
//   if (!isNaN(value) && value !== "") {
//     value = Math.max(0, Math.min(8000, parseInt(value)));
//     maxRange.value = value;
//     updateInputs();
//     updateProgress();
//     filterProducts(); // Lọc sản phẩm
//   } else {
//     updateInputs();
//   }
// });

// minPrice.addEventListener("keydown", (e) => {
//   if (e.key === "Enter") {
//     minPrice.blur();
//   }
// });

// maxPrice.addEventListener("keydown", (e) => {
//   if (e.key === "Enter") {
//     maxPrice.blur();
//   }
// });

// function updateInputs() {
//   minPrice.value = "$" + parseInt(minRange.value).toLocaleString();
//   maxPrice.value = "$" + parseInt(maxRange.value).toLocaleString();
// }

// function updateProgress() {
//   const minVal = parseInt(minRange.value);
//   const maxVal = parseInt(maxRange.value);
//   const minPercent = (minVal / 8000) * 100;
//   const maxPercent = (maxVal / 8000) * 100;
//   progress.style.left = minPercent + "%";
//   progress.style.width = maxPercent - minPercent + "%";
// }

// // Hàm lọc sản phẩm
// function filterProducts() {
//   let min_price = $("#minPrice").val().replace(/[$,]/g, "");
//   let max_price = $("#maxPrice").val().replace(/[$,]/g, "");
//   min_price = parseInt(min_price) || 0;
//   max_price = parseInt(max_price) || 8000;

//   // Lọc sản phẩm từ danh sách gốc
//   const filteredProducts = window.originalProducts.filter((product) => {
//     const activeColor =
//       product.colors.find((color) => color.active) || product.colors[0];
//     const price = activeColor.price || product.price;
//     return price >= min_price && price <= max_price;
//   });

//   renderProducts(filteredProducts); // Render sản phẩm đã lọc
// }

function toggleFilterOptions(event) {
  event.preventDefault();
  const filterOptions = document.querySelectorAll(
    ".filter-option:not(.toggle)"
  );
  const toggleIcon = document.querySelector(".toggle i");
  const isExpanded = toggleIcon.classList.contains("fa-angle-up");

  filterOptions.forEach((option, index) => {
    if (isExpanded) {
      if (index >= 10) {
        option.classList.add("hidden");
      }
    } else {
      option.classList.remove("hidden");
    }
  });

  toggleIcon.classList.toggle("fa-angle-down", isExpanded);
  toggleIcon.classList.toggle("fa-angle-up", !isExpanded);
}

document.addEventListener("DOMContentLoaded", () => {
  const filterOptions = document.querySelectorAll(
    ".filter-option:not(.toggle)"
  );
  filterOptions.forEach((option, index) => {
    if (index >= 10) {
      option.classList.add("hidden");
    } else {
      option.classList.remove("hidden");
    }
  });
});
