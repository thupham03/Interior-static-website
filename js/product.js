document.querySelectorAll(".product-style-item").forEach((item) => {
  item.addEventListener("click", function () {
    document
      .querySelectorAll(".product-style-item")
      .forEach((i) => i.classList.remove("active"));
    this.classList.add("active");
  });
});

document.querySelectorAll(".product-material-item button").forEach((button) => {
  button.addEventListener("click", function () {
    document
      .querySelectorAll(".product-material-item button")
      .forEach((b) => b.classList.remove("active"));
    this.classList.add("active");
  });
});

document.querySelectorAll(".color-item").forEach((item) => {
  item.addEventListener("click", function () {
    const parent = this.closest(".color-section");
    parent
      .querySelectorAll(".color-item")
      .forEach((i) => i.classList.remove("active"));
    this.classList.add("active");
  });
});

document.querySelectorAll(".product-buy-thumb-item").forEach((item) => {
  item.addEventListener("click", function () {
    document
      .querySelectorAll(".product-buy-thumb-item")
      .forEach((i) => (i.style.border = "1px solid transparent"));
    this.style.border = "1px solid #ff6458";

    // Update main image
    const mainImg = document.querySelector(".product-buy-img img");
    const thumbImg = this.querySelector("img");
    mainImg.src = thumbImg.src;
  });
});

// hide show product detail

document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".product-detail-item");
  items.forEach((item) => {
    const title = item.querySelector(".detail-item-title");
    const content = item.querySelector(".detail-item-content");
    const icon = title.querySelector("i");

    title.addEventListener("click", () => {
      const isCollapsed = content.classList.contains("collapse");
      content.classList.toggle("show", isCollapsed);
      content.classList.toggle("collapse", !isCollapsed);
      icon.classList.toggle("fa-plus", !isCollapsed);
      icon.classList.toggle("fa-minus", isCollapsed);
    });
  });
});

class ProductSlider {
  constructor(container) {
    this.container =
      typeof container === "string"
        ? document.querySelector(container)
        : container;

    // Kiểm tra xem container có tồn tại không
    if (!this.container) {
      console.error("Container not found:", container);
      return;
    }

    this.sliderTrack = this.container.querySelector(".slider-track");
    this.prevBtn = this.container.querySelector(".product-slider-prev");
    this.nextBtn = this.container.querySelector(".product-slider-next");

    // Kiểm tra xem các phần tử cần thiết có tồn tại không
    if (!this.sliderTrack || !this.prevBtn || !this.nextBtn) {
      console.error("Missing required elements in container:", {
        sliderTrack: !!this.sliderTrack,
        prevBtn: !!this.prevBtn,
        nextBtn: !!this.nextBtn,
      });
      return;
    }

    this.currentIndex = 0;
    this.itemWidth = 240; // 230px width + 10px gap (từ CSS)
    this.visibleItems = this.getVisibleItems();
    this.totalItems = this.container.querySelectorAll(
      ".product-suggest-main-item"
    ).length;
    this.maxIndex = Math.max(0, this.totalItems - this.visibleItems);

    this.init();
    this.updateButtons();
  }

  getVisibleItems() {
    const sliderContainer = this.container.querySelector(".slider-container");
    if (!sliderContainer) {
      console.error("Slider container not found");
      return 1;
    }
    const containerWidth = sliderContainer.offsetWidth;
    return Math.floor(containerWidth / this.itemWidth);
  }

  init() {
    // Thêm sự kiện cho nút prev và next
    this.prevBtn.addEventListener("click", () => this.prev());
    this.nextBtn.addEventListener("click", () => this.next());

    // Hỗ trợ cảm ứng (swipe)
    let startX = 0;
    let isDragging = false;

    this.sliderTrack.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
      isDragging = true;
    });

    this.sliderTrack.addEventListener("touchmove", (e) => {
      if (!isDragging) return;
      e.preventDefault();
    });

    this.sliderTrack.addEventListener("touchend", (e) => {
      if (!isDragging) return;
      const endX = e.changedTouches[0].clientX;
      const diff = startX - endX;

      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          this.next();
        } else {
          this.prev();
        }
      }
      isDragging = false;
    });

    // Xử lý resize cửa sổ
    window.addEventListener("resize", () => {
      this.visibleItems = this.getVisibleItems();
      this.maxIndex = Math.max(0, this.totalItems - this.visibleItems);
      this.currentIndex = Math.min(this.currentIndex, this.maxIndex);
      this.updateSlider();
    });

    // Chức năng nút heart
    this.container.querySelectorAll(".fa-heart").forEach((heart) => {
      heart.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();

        if (this.classList.contains("fa-regular")) {
          this.classList.remove("fa-regular");
          this.classList.add("fa-solid");
          this.style.color = "#e74c3c";
        } else {
          this.classList.remove("fa-solid");
          this.classList.add("fa-regular");
          this.style.color = "#666";
        }
      });
    });
  }

  prev() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.updateSlider();
    }
  }

  next() {
    if (this.currentIndex < this.maxIndex) {
      this.currentIndex++;
      this.updateSlider();
    }
  }

  updateSlider() {
    const translateX = -this.currentIndex * this.itemWidth;
    this.sliderTrack.style.transform = `translateX(${translateX}px)`;
    this.updateButtons();
  }

  updateButtons() {
    this.prevBtn.disabled = this.currentIndex === 0;
    this.nextBtn.disabled = this.currentIndex >= this.maxIndex;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".product-suggest").forEach((container) => {
    new ProductSlider(container);
  });
});

function toggleReadMore(textId, button) {
  const textElement = document.getElementById(textId);
  const isCollapsed = textElement.classList.contains("collapsed");

  if (isCollapsed) {
    textElement.classList.remove("collapsed");
    button.textContent = "Read less";
    button.style.display = "none";
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const reviewTexts = document.querySelectorAll(".review-text");

  reviewTexts.forEach((text, index) => {
    if (text.textContent.length > 150 && !text.id) {
      text.id = `reviewText${index}`;
      text.classList.add("collapsed");

      const readMoreBtn = document.createElement("button");
      readMoreBtn.className = "read-more-btn";
      readMoreBtn.textContent = "Read more";
      readMoreBtn.onclick = function () {
        toggleReadMore(text.id, this);
      };

      text.parentNode.appendChild(readMoreBtn);
    }
  });
});

const productNav = document.querySelector(".product-nav");
const mainProductRight = document.querySelector(".main-product-right");
const navHeight = productNav.offsetHeight;

function handleStickyNav() {
  const mainProductRightRect = mainProductRight.getBoundingClientRect();
  const scrollPosition = window.scrollY;

  if (scrollPosition >= mainProductRightRect.top + window.scrollY - navHeight) {
    productNav.classList.add("sticky");
  } else {
    productNav.classList.remove("sticky");
  }
}

// Intersection Observer cho Reviews Tab Highlight
const reviewsSection = document.querySelector("#reviews");
const reviewsLink = document.querySelector(
  '.product-nav-name a[href="#reviews"]'
);
const navLinks = document.querySelectorAll(".product-nav-name a");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => link.classList.remove("active"));
        reviewsLink.classList.add("active");
      } else {
        reviewsLink.classList.remove("active");
        // Kích hoạt tab Overview hoặc Details khi cuộn
        const overviewSection = document.querySelector("#overview");
        const detailsSection = document.querySelector("#details");
        const overviewLink = document.querySelector(
          '.product-nav-name a[href="#overview"]'
        );
        const detailsLink = document.querySelector(
          '.product-nav-name a[href="#details"]'
        );

        const overviewRect = overviewSection.getBoundingClientRect();
        const detailsRect = detailsSection.getBoundingClientRect();

        if (
          overviewRect.top <= window.innerHeight &&
          overviewRect.bottom >= 0
        ) {
          navLinks.forEach((link) => link.classList.remove("active"));
          overviewLink.classList.add("active");
        } else if (
          detailsRect.top <= window.innerHeight &&
          detailsRect.bottom >= 0
        ) {
          navLinks.forEach((link) => link.classList.remove("active"));
          detailsLink.classList.add("active");
        }
      }
    });
  },
  { threshold: 0.1 }
);

observer.observe(reviewsSection);

// Event Listeners
window.addEventListener("scroll", handleStickyNav);
window.addEventListener("resize", handleStickyNav);

// Kiểm tra ban đầu
handleStickyNav();

//scroll right section with mouse wheel
document.addEventListener(
  "wheel",
  function (event) {
    const rightSection = document.querySelector(".main-product-right");
    const scrollTop = rightSection.scrollTop;
    const scrollHeight = rightSection.scrollHeight;
    const clientHeight = rightSection.clientHeight;
    const pageScrollTop =
      window.pageYOffset || document.documentElement.scrollTop;
    const nav = document.querySelector(".product-nav");

    if (scrollTop + clientHeight < scrollHeight) {
      event.preventDefault();
      rightSection.scrollTop += event.deltaY * 0.5;
      return;
    } else if (event.deltaY < 0 && pageScrollTop <= 0 && scrollTop > 0) {
      event.preventDefault();
      rightSection.scrollTop += event.deltaY * 0.5;
      return;
    }

    if (scrollTop + clientHeight >= scrollHeight - 1) {
      // Cuộn hết nội dung
      nav.classList.add("sticky");
    } else if (scrollTop <= 0) {
      // Cuộn lên hết
      nav.classList.remove("sticky");
    }
  },
  { passive: false }
);

/// data

const productData = [
  {
    id: 1,
    name: "Arrangement",
    type: "style",
    items: [
      {
        id: 1,
        name: '87" Corner Sectional',
        icon: "https://cdn-images.article.com/attributes/leigh-132-pit-sectional/leigh-87-corner-sectional/image1998-63.svg",
        active: true,
      },
      {
        id: 2,
        name: '132" Pit Sectional',
        icon: "https://cdn-images.article.com/attributes/leigh-132-pit-sectional/leigh-87-corner-sectional/image1998-63.svg",
        active: false,
      },
      {
        id: 3,
        name: "L-Shape Sectional",
        icon: "https://cdn-images.article.com/attributes/leigh-132-pit-sectional/leigh-87-corner-sectional/image1998-63.svg",
        active: false,
      },
      {
        id: 4,
        name: "U-Shape Sectional",
        icon: "https://cdn-images.article.com/attributes/leigh-132-pit-sectional/leigh-87-corner-sectional/image1998-63.svg",
        active: false,
      },
      {
        id: 5,
        name: '92" Small Modular 3 Piece Ottoman Sectional',
        icon: "https://cdn-images.article.com/attributes/leigh-132-pit-sectional/leigh-87-corner-sectional/image1998-63.svg",
        active: false,
      },
    ],
  },
  {
    id: 2,
    name: "Featured Material",
    type: "material",
    items: [
      {
        id: 1,
        name: "Fabric",
        icon: "../default-image.png",
        active: true,
      },
      {
        id: 2,
        name: "Velvet",
        icon: "../default-image.png",
        active: false,
      },
    ],
  },
  {
    id: 3,
    name: "Stocked Color",
    type: "stocked-color",
    items: [
      {
        id: 1,
        name: "Silver Gray",
        class: "color-dark",
        icon: "../default-image.png",
        active: true,
      },
      {
        id: 2,
        name: "Light Gray",
        class: "color-light",
        icon: "../default-image.png",
        active: false,
      },
      {
        id: 3,
        name: "Beige",
        class: "color-beige",
        icon: "../default-image.png",
        active: false,
      },
    ],
  },
  {
    id: 4,
    name: "Custom Color",
    type: "custom-color",
    items: [
      {
        id: 1,
        name: "Dark Gray",
        class: "color-dark",
        icon: "../default-image.png",
        active: false,
      },
      {
        id: 2,
        name: "Light",
        class: "color-light",
        icon: "../default-image.png",
        active: false,
      },
      {
        id: 3,
        name: "Brown",
        class: "color-brown",
        icon: "../default-image.png",
        active: false,
      },
      {
        id: 4,
        name: "Green",
        class: "color-green",
        icon: "../default-image.png",
        active: false,
      },
      {
        id: 5,
        name: "Blue",
        class: "color-blue",
        icon: "../default-image.png",
        active: false,
      },
    ],
  },
];

let currentSelection = {
  style: 1,
  material: 1,
  "stocked-color": 1,
  "custom-color": null,
};

// Hàm khởi tạo
function initializeProduct() {
  renderAttributes();
  loadProductImages();
}

function renderArrangements() {
  renderAttributes();
}

function renderMaterials() {
  renderAttributes();
}

function renderStockedColors() {
  renderAttributes();
}

function renderCustomColors() {
  renderAttributes();
}

function selectArrangement(arrangementId) {
  selectItem("style", arrangementId);
}

function selectMaterial(materialId) {
  selectItem("material", materialId);
}

function selectStockedColor(colorId) {
  selectItem("stocked-color", colorId);
}

function selectCustomColor(colorId) {
  selectItem("custom-color", colorId);
}

function renderAttributes() {
  const container = document.querySelector(".main-product-attributes");

  if (!container) {
    const alternativeContainers = [
      document.getElementById("arrangement-options")?.parentElement
        ?.parentElement,
      document.querySelector(".product-attributes"),
      document.querySelector(".main-product-style")?.parentElement,
    ];

    const foundContainer = alternativeContainers.find((el) => el !== null);
    if (!foundContainer) {
      return;
    }

    renderAttributesInContainer(foundContainer);
    return;
  }

  renderAttributesInContainer(container);
}

function renderAttributesInContainer(container) {
  container.innerHTML = "";

  productData.forEach((attribute, index) => {
    const sectionElement = document.createElement("div");
    sectionElement.className = `main-product-${attribute.type}`;

    const infoElement = document.createElement("div");
    infoElement.className = "product-style-info";

    const activeItem =
      attribute.items.find((item) => item.active) || attribute.items[0];
    let displayName = activeItem ? activeItem.name : "";

    if (attribute.type === "stocked-color" && activeItem) {
      displayName = `${activeItem.name}, Performance Fabric`;
    }

    infoElement.innerHTML = `
      <span>${attribute.name}:</span>
      <span class="main-style-name" id="current-${attribute.type}">${displayName}</span>
    `;

    if (attribute.type === "custom-color") {
      infoElement.innerHTML += `<a class="order-swatches">Order Swatches</a>`;
    }

    const optionsElement = document.createElement("div");
    optionsElement.className = getOptionsClassName(attribute.type);
    optionsElement.id = `${attribute.type}-options`;

    renderAttributeItems(optionsElement, attribute);

    sectionElement.appendChild(infoElement);
    sectionElement.appendChild(optionsElement);

    container.appendChild(sectionElement);

    if (index < productData.length - 1) {
      const hrElement = document.createElement("hr");
      hrElement.className = "main-product-line";
      container.appendChild(hrElement);
    }
  });
}

function getOptionsClassName(type) {
  switch (type) {
    case "style":
      return "style-options";
    case "material":
      return "material-options";
    case "stocked-color":
    case "custom-color":
      return "color-options";
    default:
      return "options";
  }
}

function renderAttributeItems(container, attribute) {
  container.innerHTML = "";

  attribute.items.forEach((item) => {
    const itemElement = document.createElement("div");

    switch (attribute.type) {
      case "style":
        itemElement.className = `product-style-item ${
          item.active ? "active" : ""
        }`;
        itemElement.innerHTML = `<img src="${item.icon}" alt="${item.name}" />`;
        itemElement.addEventListener("click", () =>
          selectItem(attribute.type, item.id)
        );
        break;

      case "material":
        itemElement.className = "product-material-item";
        itemElement.innerHTML = `<button class="${
          item.active ? "active" : ""
        }">${item.name}</button>`;
        itemElement.addEventListener("click", () =>
          selectItem(attribute.type, item.id)
        );
        break;

      case "stocked-color":
      case "custom-color":
        itemElement.className = `color-item ${item.class || ""} ${
          item.active ? "active" : ""
        }`;
        itemElement.addEventListener("click", () =>
          selectItem(attribute.type, item.id)
        );
        break;
    }

    container.appendChild(itemElement);
  });
}

function selectItem(attributeType, itemId) {
  try {
    const attribute = productData.find((attr) => attr.type === attributeType);
    const item = attribute?.items.find((item) => item.id === itemId);

    if (!attribute || !item) {
      console.warn(
        `Attribute type "${attributeType}" or item ID "${itemId}" not found`
      );
      return;
    }

    attribute.items.forEach((item) => (item.active = false));
    item.active = true;

    if (attributeType === "stocked-color") {
      const customColorAttr = productData.find(
        (attr) => attr.type === "custom-color"
      );
      if (customColorAttr) {
        customColorAttr.items.forEach((item) => (item.active = false));
      }
      currentSelection["custom-color"] = null;
    } else if (attributeType === "custom-color") {
      const stockedColorAttr = productData.find(
        (attr) => attr.type === "stocked-color"
      );
      if (stockedColorAttr) {
        stockedColorAttr.items.forEach((item) => (item.active = false));
      }
      currentSelection["stocked-color"] = null;
    }
    currentSelection[attributeType] = itemId;

    updateDisplayName(attributeType, item);
    renderAttributes();
    loadProductImages();
  } catch (error) {
    console.error("Error in selectItem:", error);
  }
}

function updateDisplayName(attributeType, item) {
  const displayElement = document.getElementById(`current-${attributeType}`);
  if (!displayElement) return;

  let displayName = item.name;
  if (attributeType === "stocked-color") {
    displayName = `${item.name}, Performance Fabric`;
  }

  displayElement.textContent = displayName;

  if (attributeType === "stocked-color") {
    const customColorDisplay = document.getElementById("current-custom-color");
    if (customColorDisplay) customColorDisplay.textContent = "";
  } else if (attributeType === "custom-color") {
    const stockedColorDisplay = document.getElementById(
      "current-stocked-color"
    );
    if (stockedColorDisplay) stockedColorDisplay.textContent = "";
  }
}

function loadProductImages() {
  const mainImage = document.getElementById("main-image");
  const thumbnailContainer = document.getElementById("thumbnail-container");

  if (mainImage) mainImage.classList.add("loading");
  if (thumbnailContainer) thumbnailContainer.classList.add("loading");

  setTimeout(() => {
    const imageData = generateImageData();

    if (mainImage) {
      const tempImg = new Image();
      tempImg.onload = function () {
        mainImage.src = this.src;
        mainImage.alt = imageData.alt;
        mainImage.classList.remove("loading");
      };
      tempImg.src = imageData.mainImage;
    }

    if (thumbnailContainer) {
      thumbnailContainer.innerHTML = "";
      imageData.thumbnails.forEach((thumb, index) => {
        const thumbItem = document.createElement("div");
        thumbItem.className = `product-buy-thumb-item ${
          index === 0 ? "active" : ""
        }`;
        thumbItem.innerHTML = `<img src="${thumb}" alt="" />`;
        thumbItem.addEventListener("click", () =>
          selectThumbnail(thumb, thumbItem)
        );
        thumbnailContainer.appendChild(thumbItem);
      });

      thumbnailContainer.classList.remove("loading");
    }

    updateProductInfo(imageData);
  }, 500);
}

function generateImageData() {
  const styleAttr = productData.find((attr) => attr.type === "style");
  const materialAttr = productData.find((attr) => attr.type === "material");
  const stockedColorAttr = productData.find(
    (attr) => attr.type === "stocked-color"
  );
  const customColorAttr = productData.find(
    (attr) => attr.type === "custom-color"
  );

  const selectedStyle = styleAttr?.items.find((item) => item.active);
  const selectedMaterial = materialAttr?.items.find((item) => item.active);
  const selectedStockedColor = stockedColorAttr?.items.find(
    (item) => item.active
  );
  const selectedCustomColor = customColorAttr?.items.find(
    (item) => item.active
  );

  let selectedImages = [
    "https://cdn-images.article.com/products/SKU26136/2890x1500/image167422.jpg?w=2600&q=60&fm=webp&fit=max",
    "https://cdn-images.article.com/products/SKU26136/2890x1500/image167422.jpg?w=2600&q=60&fm=webp&fit=max",
    "https://cdn-images.article.com/products/SKU26136/2890x1500/image167422.jpg?w=2600&q=60&fm=webp&fit=max",
  ];

  let altText = `${selectedStyle?.name || ""} - ${
    selectedMaterial?.name || ""
  }`;
  let title = `Leigh 121.5" ${selectedStyle?.name || ""} - ${
    selectedMaterial?.name || ""
  }`;

  // Logic hình ảnh cụ thể (giữ nguyên logic cũ nhưng cập nhật cách truy cập dữ liệu)
  if (
    selectedStyle?.id === 1 &&
    selectedStockedColor?.id === 1 &&
    selectedMaterial?.id === 1
  ) {
    selectedImages = [
      "https://cdn-images.article.com/products/SKU26068/2890x1500/image174092.jpg?w=2600&q=60&fm=webp&fit=max",
      "https://cdn-images.article.com/products/SKU26068/2890x1500/image174093.jpg?w=2600&q=60&fm=webp&fit=max",
      "https://cdn-images.article.com/products/SKU26068/2890x1500/image177291.jpg?w=2600&q=60&fm=webp&fit=max",
    ];
    altText = `${selectedStyle.name} - ${selectedMaterial.name} - ${selectedStockedColor.name}, Performance Fabric`;
    title = `Leigh 121.5" ${selectedStyle.name} - ${selectedStockedColor.name}, Performance Fabric`;
  }
  return {
    mainImage: selectedImages[0],
    thumbnails: selectedImages,
    alt: altText,
    price: calculatePrice(),
    title: title,
  };
}

function calculatePrice() {
  let basePrice = 3949;

  const materialAttr = productData.find((attr) => attr.type === "material");
  const styleAttr = productData.find((attr) => attr.type === "style");

  const selectedMaterial = materialAttr?.items.find((item) => item.active);
  const selectedStyle = styleAttr?.items.find((item) => item.active);

  if (selectedMaterial?.id === 2) basePrice += 200; // Velvet
  if (selectedStyle?.id === 2) basePrice += 300; // 132" Pit Sectional
  if (selectedStyle?.id === 5) basePrice += 400; // 92" Small Modular

  return basePrice;
}

function updateProductInfo(imageData) {
  const titleElement = document.getElementById("product-title");
  const priceElement = document.getElementById("product-price");

  if (titleElement) titleElement.textContent = imageData.title;
  if (priceElement) priceElement.textContent = `$${imageData.price}`;
}

function selectThumbnail(imageSrc, thumbElement) {
  document.querySelectorAll(".product-buy-thumb-item").forEach((item) => {
    item.classList.remove("active");
  });

  thumbElement.classList.add("active");

  const mainImage = document.getElementById("main-image");
  if (mainImage) {
    mainImage.classList.add("loading");

    const tempImg = new Image();
    tempImg.onload = function () {
      mainImage.src = this.src;
      mainImage.classList.remove("loading");
    };
    tempImg.src = imageSrc;
  }
}

document.addEventListener("DOMContentLoaded", initializeProduct);

async function fetchProductData(selection) {
  try {
    const response = await fetch("/api/product/images", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-CSRF-TOKEN": document
          .querySelector('meta[name="csrf-token"]')
          ?.getAttribute("content"),
      },
      body: JSON.stringify(selection),
    });

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching product data:", error);
    throw error;
  }
}

let imgPopupCurrentIndex = 0;
let imgPopupZoomLevel = 1;

const imgPopupImages = [
  "https://cdn-images.article.com/products/SKU26136/2890x1500/image167422.jpg?w=2600&q=60&fm=webp&fit=max",
  "https://cdn-images.article.com/products/SKU26136/2890x1500/image167423.jpg?w=2600&q=60&fm=webp&fit=max",
  "https://cdn-images.article.com/products/SKU26136/2890x1500/image167424.jpg?w=2600&q=60&fm=webp&fit=max",
];

// Thêm event listener cho .product-buy-img
document.addEventListener("DOMContentLoaded", function () {
  const productBuyImg = document.querySelector(".product-buy-img");
  if (productBuyImg) {
    productBuyImg.addEventListener("click", function () {
      openImgPopup();
    });
  }

  // Thêm event listener cho các button với stopPropagation
  const prevButton = document.querySelector(".product-swiper-button-pre");
  const nextButton = document.querySelector(".product-swiper-button-next");
  const viewInSpaceBtn = document.querySelector(".product-swiper-button-view a");

  if (prevButton) {
    prevButton.addEventListener("click", function (event) {
      event.stopPropagation();
      previousImgPopupImage();
    });
  }

  if (nextButton) {
    nextButton.addEventListener("click", function (event) {
      event.stopPropagation();
      nextImgPopupImage();
    });
  }

  if (viewInSpaceBtn) {
    viewInSpaceBtn.addEventListener("click", function (event) {
      event.stopPropagation();
      event.preventDefault();
      document.getElementById("qrModal").classList.add("active");
      document.body.classList.add("ar-qr-modal-open");
    });
  }
});

function openImgPopup() {
  document.getElementById("imgPopupOverlay").classList.add("img-popup-active");
  document.body.style.overflow = "hidden";
}

function closeImgPopup() {
  document
    .getElementById("imgPopupOverlay")
    .classList.remove("img-popup-active");
  document.body.style.overflow = "auto";
  resetImgPopupZoom();
}

function changeImgPopupImage(index) {
  imgPopupCurrentIndex = index;
  document.getElementById("imgPopupMainImage").src = imgPopupImages[index];

  // Update active thumbnail
  document.querySelectorAll(".img-popup-thumbnail-item").forEach((item, i) => {
    item.classList.toggle("img-popup-active", i === index);
  });

  // Update active dot
  document.querySelectorAll(".img-popup-dot").forEach((dot, i) => {
    dot.classList.toggle("img-popup-active", i === index);
  });

  resetImgPopupZoom();
}

function previousImgPopupImage() {
  imgPopupCurrentIndex =
    (imgPopupCurrentIndex - 1 + imgPopupImages.length) % imgPopupImages.length;
  changeImgPopupImage(imgPopupCurrentIndex);
}

function nextImgPopupImage() {
  imgPopupCurrentIndex = (imgPopupCurrentIndex + 1) % imgPopupImages.length;
  changeImgPopupImage(imgPopupCurrentIndex);
}

function zoomImgPopup() {
  imgPopupZoomLevel = imgPopupZoomLevel === 1 ? 2 : 1;
  const mainImage = document.getElementById("imgPopupMainImage");
  mainImage.style.transform = `scale(${imgPopupZoomLevel})`;
  mainImage.classList.toggle("img-popup-zoomed", imgPopupZoomLevel > 1);

  // Update button text
  const zoomButton = document.querySelector(".img-popup-zoom-button");
  zoomButton.innerHTML =
    imgPopupZoomLevel === 1
      ? '<i class="fas fa-search-plus"></i> ZOOM IN'
      : '<i class="fas fa-search-minus"></i> ZOOM OUT';
}

function resetImgPopupZoom() {
  imgPopupZoomLevel = 1;
  const mainImage = document.getElementById("imgPopupMainImage");
  mainImage.style.transform = "scale(1)";
  mainImage.classList.remove("img-popup-zoomed");

  // Reset button text
  const zoomButton = document.querySelector(".img-popup-zoom-button");
  zoomButton.innerHTML = '<i class="fas fa-search-plus"></i> ZOOM IN';
}

function scrollImgPopupThumbnails(direction) {
  console.log("Scroll thumbnails:", direction);
}

// Click on main image to zoom
document
  .getElementById("imgPopupMainImage")
  .addEventListener("click", function () {
    zoomImgPopup();
  });

// Close popup when clicking outside
document
  .getElementById("imgPopupOverlay")
  .addEventListener("click", function (e) {
    if (e.target === this) {
      closeImgPopup();
    }
  });

// Keyboard navigation
document.addEventListener("keydown", function (e) {
  if (
    document
      .getElementById("imgPopupOverlay")
      .classList.contains("img-popup-active")
  ) {
    if (e.key === "Escape") {
      closeImgPopup();
    } else if (e.key === "ArrowLeft") {
      previousImgPopupImage();
    } else if (e.key === "ArrowRight") {
      nextImgPopupImage();
    }
  }
});

// Enable dragging for zoomed images
let imgPopupIsDragging = false;
let imgPopupStartX, imgPopupStartY, imgPopupInitialX, imgPopupInitialY;

const imgPopupMainImage = document.getElementById("imgPopupMainImage");

imgPopupMainImage.addEventListener("mousedown", function (e) {
  if (imgPopupZoomLevel > 1) {
    imgPopupIsDragging = true;
    imgPopupStartX = e.clientX;
    imgPopupStartY = e.clientY;

    const transform = window.getComputedStyle(this).transform;
    if (transform !== "none") {
      const matrix = transform.match(/matrix\(([^)]+)\)/);
      if (matrix) {
        const values = matrix[1].split(", ");
        imgPopupInitialX = parseFloat(values[4]) || 0;
        imgPopupInitialY = parseFloat(values[5]) || 0;
      }
    } else {
      imgPopupInitialX = 0;
      imgPopupInitialY = 0;
    }

    this.style.cursor = "grabbing";
    e.preventDefault();
  }
});

document.addEventListener("mousemove", function (e) {
  if (!imgPopupIsDragging || imgPopupZoomLevel <= 1) return;

  const deltaX = e.clientX - imgPopupStartX;
  const deltaY = e.clientY - imgPopupStartY;

  imgPopupMainImage.style.transform = `scale(${imgPopupZoomLevel}) translate(${
    (imgPopupInitialX + deltaX) / imgPopupZoomLevel
  }px, ${(imgPopupInitialY + deltaY) / imgPopupZoomLevel}px)`;
});

document.addEventListener("mouseup", function () {
  if (imgPopupIsDragging) {
    imgPopupIsDragging = false;
    if (imgPopupZoomLevel > 1) {
      imgPopupMainImage.style.cursor = "zoom-out";
    }
  }
});

// QR Code handling
const viewInSpaceBtn = document.getElementById("viewInSpaceBtn");
const qrModal = document.getElementById("qrModal");
const closeModal = document.getElementById("closeModal");
const body = document.body;
const qrCanvas = document.querySelector(".ar-qr-code-canvas");
const ctx = qrCanvas.getContext("2d");

function drawRandomQRCode() {
  const size = 280;
  const cellSize = 10;
  const cells = size / cellSize;

  // Vẽ nền trắng
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, size, size);

  // Vẽ các góc đánh dấu (đặc trưng của QR code)
  function drawCorner(x, y) {
    ctx.fillStyle = "black";
    ctx.fillRect(x, y, 70, 70);
    ctx.fillStyle = "white";
    ctx.fillRect(x + 10, y + 10, 50, 50);
    ctx.fillStyle = "black";
    ctx.fillRect(x + 20, y + 20, 30, 30);
  }

  drawCorner(0, 0);
  drawCorner(size - 70, 0);
  drawCorner(0, size - 70);

  ctx.fillStyle = "black";
  for (let i = 0; i < cells; i++) {
    for (let j = 0; j < cells; j++) {
      if (
        (i < 7 && j < 7) ||
        (i < 7 && j >= cells - 7) ||
        (i >= cells - 7 && j < 7)
      ) {
        continue;
      }
      // Ngẫu nhiên quyết định vẽ ô (50% cơ hội)
      if (Math.random() > 0.5) {
        ctx.fillRect(i * cellSize, j * cellSize, cellSize, cellSize);
      }
    }
  }
}

drawRandomQRCode();

viewInSpaceBtn.addEventListener("click", function (e) {
  e.preventDefault();
  e.stopPropagation(); // Ngăn sự kiện lan truyền
  qrModal.classList.add("active");
  body.style.overflow = "hidden"; // Ngăn cuộn trang
});

closeModal.addEventListener("click", function () {
  qrModal.classList.remove("active");
  body.style.overflow = "auto"; // Khôi phục cuộn trang
});

qrModal.addEventListener("click", function (e) {
  if (e.target === qrModal) {
    qrModal.classList.remove("active");
    body.style.overflow = "auto"; // Khôi phục cuộn trang
  }
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && qrModal.classList.contains("active")) {
    qrModal.classList.remove("active");
    body.style.overflow = "auto"; // Khôi phục cuộn trang
  }
});

// Biến để theo dõi chỉ số ảnh hiện tại (đã khai báo trong mã của bạn)
// Đảm bảo biến currentThumbnailIndex được khai báo ở đầu
let currentThumbnailIndex = 0;

// Hàm loadProductImages (thay thế hàm hiện có trong mã của bạn)
function loadProductImages() {
  const mainImage = document.getElementById("main-image");
  const thumbnailContainer = document.getElementById("thumbnail-container");

  mainImage.classList.add("loading");
  thumbnailContainer.classList.add("loading");

  setTimeout(() => {
    const imageData = generateImageData();

    // Đặt lại currentThumbnailIndex về 0 khi thay đổi lựa chọn
    currentThumbnailIndex = 0;

    thumbnailContainer.innerHTML = "";
    imageData.thumbnails.forEach((thumb, index) => {
      const thumbItem = document.createElement("div");
      thumbItem.className = `product-buy-thumb-item ${
        index === currentThumbnailIndex ? "active" : ""
      }`;
      thumbItem.innerHTML = `<img src="${thumb}" alt="" />`;
      thumbItem.addEventListener("click", () =>
        selectThumbnail(thumb, thumbItem, index)
      );
      thumbnailContainer.appendChild(thumbItem);
    });

    thumbnailContainer.classList.remove("loading");

    const selectedThumb = document.querySelectorAll(".product-buy-thumb-item")[
      currentThumbnailIndex
    ];
    if (selectedThumb) {
      const imageSrc = selectedThumb.querySelector("img").src;
      selectThumbnail(imageSrc, selectedThumb, currentThumbnailIndex);
    } else {
      const tempImg = new Image();
      tempImg.onload = function () {
        mainImage.src = this.src;
        mainImage.alt = imageData.alt;
        mainImage.classList.remove("loading");
      };
      tempImg.src = imageData.mainImage;
    }

    updateProductInfo(imageData);
  }, 500);
}

function initializeSwiperButtons() {
  const prevButton = document.querySelector(".product-swiper-button-pre");
  const nextButton = document.querySelector(".product-swiper-button-next");

  prevButton.removeEventListener("click", prevImage);
  nextButton.removeEventListener("click", nextImage);

  prevButton.addEventListener("click", prevImage);
  nextButton.addEventListener("click", nextImage);
}

function prevImage() {
  const thumbnails = document.querySelectorAll(".product-buy-thumb-item");
  if (thumbnails.length === 0) return;

  currentThumbnailIndex =
    (currentThumbnailIndex - 1 + thumbnails.length) % thumbnails.length;
  const selectedThumb = thumbnails[currentThumbnailIndex];
  const imageSrc = selectedThumb.querySelector("img").src;

  selectThumbnail(imageSrc, selectedThumb, currentThumbnailIndex);
}

function nextImage() {
  const thumbnails = document.querySelectorAll(".product-buy-thumb-item");
  if (thumbnails.length === 0) return;

  currentThumbnailIndex = (currentThumbnailIndex + 1) % thumbnails.length;
  const selectedThumb = thumbnails[currentThumbnailIndex];
  const imageSrc = selectedThumb.querySelector("img").src;

  selectThumbnail(imageSrc, selectedThumb, currentThumbnailIndex);
}

function selectThumbnail(imageSrc, thumbElement, index) {
  document.querySelectorAll(".product-buy-thumb-item").forEach((item) => {
    item.classList.remove("active");
  });

  thumbElement.classList.add("active");
  currentThumbnailIndex = index;

  const mainImage = document.getElementById("main-image");
  mainImage.classList.add("loading");

  const tempImg = new Image();
  tempImg.onload = function () {
    mainImage.src = this.src;
    mainImage.classList.remove("loading");
  };
  tempImg.src = imageSrc;
}

function initializeProduct() {
  renderArrangements();
  renderMaterials();
  renderStockedColors();
  renderCustomColors();
  loadProductImages();
  initializeSwiperButtons();
}

// Khởi tạo khi page load
document.addEventListener("DOMContentLoaded", initializeProduct);

//

function toggleAccordion(header) {
  // Chỉ hoạt động trên mobile
  if (window.innerWidth > 426) {
    return;
  }

  const item = header.parentElement;
  const allItems = document.querySelectorAll(".buy-reason-item");

  // Đóng tất cả các item khác
  allItems.forEach((otherItem) => {
    if (otherItem !== item) {
      otherItem.classList.remove("active");
    }
  });

  // Toggle item hiện tại
  item.classList.toggle("active");
}

// Xử lý khi resize window
window.addEventListener("resize", function () {
  if (window.innerWidth > 426) {
    document.querySelectorAll(".buy-reason-item").forEach((item) => {
      item.classList.remove("active");
    });
  }
});
