document.addEventListener("DOMContentLoaded", () => {
  let currentActiveTooltip = null;

  document.querySelectorAll(".product-dot").forEach((dot) => {
    dot.addEventListener("click", function (e) {
      e.stopPropagation();

      const productName = this.getAttribute("data-name");
      const productPrice = this.getAttribute("data-price");
      const productImg = this.getAttribute("data-img");

      const feedbackItem = this.closest(".feedback-item");
      const tooltip = feedbackItem.querySelector(".product-tooltip");
      const tooltipId = tooltip.id;

      if (currentActiveTooltip && currentActiveTooltip !== tooltip) {
        currentActiveTooltip.classList.remove("show");
        currentActiveTooltip.classList.remove(
          "tooltip-left",
          "tooltip-center",
          "tooltip-right"
        );
        document
          .querySelectorAll(".product-dot.active")
          .forEach((dot) => dot.classList.remove("active"));
      }
      if (tooltip.classList.contains("show")) {
        tooltip.classList.remove("show");
        tooltip.classList.remove(
          "tooltip-left",
          "tooltip-center",
          "tooltip-right"
        );
        this.classList.remove("active");
        currentActiveTooltip = null;
      } else {
        document.getElementById(`${tooltipId}-name`).textContent = productName;
        document.getElementById(`${tooltipId}-price`).textContent =
          productPrice;
        document.getElementById(`${tooltipId}-img`).src = productImg;

        const img = feedbackItem.querySelector("img");
        const imgRect = img.getBoundingClientRect();
        const dotRect = this.getBoundingClientRect();

        const dotTopPx = dotRect.top - imgRect.top + dotRect.height / 2; 
        const dotLeftPx = dotRect.left - imgRect.left + dotRect.width / 2; 

        const tooltipWidth = 280; 
        const tooltipHeight = 80; 
        const offset = 15; 
        let tooltipLeftPx = dotLeftPx - tooltipWidth / 2; 
        let arrowClass = "tooltip-center";

        if (tooltipLeftPx < 10) {
          tooltipLeftPx = 10; 
          arrowClass = "tooltip-left";
        } else if (tooltipLeftPx + tooltipWidth > imgRect.width - 10) {
          tooltipLeftPx = imgRect.width - tooltipWidth - 10; 
          arrowClass = "tooltip-right";
        }

        tooltip.style.top = `${dotTopPx + offset}px`; 
        tooltip.style.left = `${tooltipLeftPx}px`;

        tooltip.classList.remove(
          "tooltip-left",
          "tooltip-center",
          "tooltip-right"
        );
        tooltip.classList.add(arrowClass);

        tooltip.classList.add("show");
        this.classList.add("active");
        currentActiveTooltip = tooltip;
      }
    });
  });

  document.addEventListener("click", (e) => {
    if (
      !e.target.closest(".product-dot") &&
      !e.target.closest(".product-tooltip")
    ) {
      if (currentActiveTooltip) {
        currentActiveTooltip.classList.remove("show");
        currentActiveTooltip.classList.remove(
          "tooltip-left",
          "tooltip-center",
          "tooltip-right"
        );
        document
          .querySelectorAll(".product-dot.active")
          .forEach((dot) => dot.classList.remove("active"));
        currentActiveTooltip = null;
      }
    }
  });
});
