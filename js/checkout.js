function onGooglePayLoaded() {
  const googlePayClient = new google.payments.api.PaymentsClient({
    environment: "TEST", // Sử dụng 'PRODUCTION' cho môi trường thật
  });

  const button = googlePayClient.createButton({
    buttonColor: "black",
    buttonType: "plain",
    buttonRadius: 20,
    onClick: () => {
      console.log("Google Pay button clicked!");
    },
    allowedPaymentMethods: [
      {
        type: "CARD",
        parameters: {
          allowedAuthMethods: ["PAN_ONLY", "CRYPTOGRAM_3DS"],
          allowedCardNetworks: ["AMEX", "DISCOVER", "MASTERCARD", "VISA"],
        },
      },
    ],
  });

  const container = document.getElementById("express-payment-button");
  if (container) {
    container.appendChild(button);
  } else {
    console.error("Container element not found");
  }
}

if (window.google && google.payments) {
  onGooglePayLoaded();
} else {
  window.addEventListener("load", onGooglePayLoaded);
}

document
  .querySelector(".mobile-order-toggle")
  .addEventListener("click", function () {
    const summarySection = document.querySelector(".mobile-order-summary-section");
    const isHidden = summarySection.style.display === "none" || summarySection.style.display === "";
    summarySection.style.display = isHidden ? "block" : "none";
    this.querySelector("span:first-child").textContent = isHidden ? "Hide Order Summary" : "Show Order Summary";

    const icon = this.querySelector("i");
    icon.classList.remove("fa-chevron-up", "fa-chevron-down");
    icon.classList.add(isHidden ? "fa-chevron-up" : "fa-chevron-down");
  });