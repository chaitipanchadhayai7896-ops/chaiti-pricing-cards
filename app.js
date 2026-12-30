const billingSwitch = document.getElementById("billing-switch");
const labelMonthly = document.getElementById("label-monthly");
const labelYearly = document.getElementById("label-yearly");
const priceElements = document.querySelectorAll(".price");
const noteElements = document.querySelectorAll(".billing-note");

let isYearly = false;

function updateBilling() {
  billingSwitch.setAttribute("aria-checked", String(isYearly));
  labelMonthly.classList.toggle("is-active", !isYearly);
  labelYearly.classList.toggle("is-active", isYearly);

  priceElements.forEach((el) => {
    el.classList.add("is-updating");
    window.setTimeout(() => {
      el.textContent = isYearly ? el.dataset.yearly : el.dataset.monthly;
      el.classList.remove("is-updating");
    }, 140);
  });

  noteElements.forEach((el) => {
    el.textContent = isYearly ? el.dataset.yearly : el.dataset.monthly;
  });
}

billingSwitch.addEventListener("click", () => {
  isYearly = !isYearly;
  updateBilling();
});

labelMonthly.addEventListener("click", () => {
  if (isYearly) {
    isYearly = false;
    updateBilling();
  }
});

labelYearly.addEventListener("click", () => {
  if (!isYearly) {
    isYearly = true;
    updateBilling();
  }
});
