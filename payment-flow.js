(() => {
  "use strict";

  const ORDER_KEY = "cominovaPaymentOrder";
  const METHOD_NAMES = {
    qris: "QRIS",
    bank: "Virtual Account",
    ewallet: "E-wallet",
  };

  function getOrder() {
    let order;
    try {
      order = JSON.parse(window.sessionStorage.getItem(ORDER_KEY) || "null");
    } catch (error) {
      console.error("Data pesanan Cominova tidak dapat dibaca.", error);
    }

    if (
      !order ||
      !order.name ||
      !METHOD_NAMES[order.method] ||
      !Number.isFinite(order.total) ||
      !Number.isInteger(order.quantity) ||
      !order.reference
    ) {
      window.location.replace("ticket.html#ticket-checkout");
      return null;
    }

    const validProviders = order.method === "bank"
      ? ["BCA", "Mandiri"]
      : order.method === "ewallet"
        ? ["DANA", "GoPay"]
        : [];
    if (order.provider && !validProviders.includes(order.provider)) {
      delete order.provider;
    }

    return order;
  }

  function formatRupiah(amount) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(amount);
  }

  function setText(id, value) {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  }

  function initMethodSelection(order) {
    const form = document.getElementById("payment-method-form");
    if (!form) return;

    const bankOptions = document.getElementById("bank-options");
    const ewalletOptions = document.getElementById("ewallet-options");
    const isBank = order.method === "bank";
    const isEwallet = order.method === "ewallet";
    if (!isBank && !isEwallet) {
      window.location.replace("payment-confirmation.html");
      return;
    }

    bankOptions.hidden = !isBank;
    ewalletOptions.hidden = !isEwallet;
    const savedProvider = form.querySelector(`input[name="provider"][value="${order.provider || ""}"]`);
    if (savedProvider) savedProvider.checked = true;
    setText("method-title", isBank ? "Pilih bank" : "Pilih e-wallet");
    setText(
      "method-description",
      isBank
        ? "Pilih bank yang akan digunakan untuk Virtual Account."
        : "Pilih e-wallet yang akan digunakan untuk pembayaran."
    );
    setText("provider-heading", isBank ? "Bank yang tersedia" : "E-wallet yang tersedia");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const selectedProvider = form.querySelector('input[name="provider"]:checked');
      const error = document.getElementById("provider-error");
      if (!selectedProvider) {
        error.textContent = "Pilih salah satu bank atau e-wallet untuk melanjutkan.";
        return;
      }

      order.provider = selectedProvider.value;
      try {
        window.sessionStorage.setItem(ORDER_KEY, JSON.stringify(order));
      } catch (storageError) {
        error.textContent = "Pilihan pembayaran tidak dapat disimpan. Coba lagi atau periksa pengaturan browser.";
        console.error("Gagal menyimpan pilihan pembayaran Cominova.", storageError);
        return;
      }
      window.location.href = "payment-confirmation.html";
    });
  }

  function renderInstructions(order) {
    const instructions = document.getElementById("payment-instructions");
    const methodName = order.method === "qris"
      ? "QRIS"
      : `${METHOD_NAMES[order.method]} · ${order.provider || "Penyedia belum dipilih"}`;

    setText("confirmation-method", methodName);

    if (order.method === "qris") {
      instructions.innerHTML = `
        <img class="qris-dummy-image" src="img/QRIS%20DUMMY.jpeg" alt="Gambar QRIS dummy">`;
    } else if (order.method === "bank") {
      instructions.textContent = `67001713152771700`;
    } else {
      instructions.textContent = `76001713152771700`;
    }
  }

  function initConfirmation(order) {
    const confirmation = document.getElementById("payment-confirmation");
    if (!confirmation) return;

    if (order.method !== "qris" && !order.provider) {
      window.location.replace("payment-method.html");
      return;
    }

    renderInstructions(order);
    const changeMethodLink = document.getElementById("change-payment-method");
    if (order.method === "qris") {
      changeMethodLink.href = "ticket.html#ticket-checkout";
      changeMethodLink.textContent = "Ganti metode pembayaran";
    }
    setText("confirmation-name", order.name);
    setText("confirmation-ticket", order.ticket);
    setText("confirmation-quantity", `${order.quantity} tiket`);
    setText("confirmation-total", formatRupiah(order.total));
    setText("confirmation-reference", order.reference);

    document.getElementById("simulate-payment").addEventListener("click", () => {
      window.location.href = "payment-complete.html";
    });
  }

  function initCompletion(order) {
    if (!document.getElementById("payment-complete")) return;

    setText("complete-name", order.name);
    setText("complete-ticket", `${order.ticket} · ${order.quantity} tiket`);
    setText(
      "complete-method",
      order.method === "qris"
        ? METHOD_NAMES.qris
        : `${METHOD_NAMES[order.method]} · ${order.provider || "Penyedia belum dipilih"}`
    );
    setText("complete-total", formatRupiah(order.total));
    setText("complete-reference", order.reference);
  }

  const order = getOrder();
  if (!order) return;

  initMethodSelection(order);
  initConfirmation(order);
  initCompletion(order);
})();
