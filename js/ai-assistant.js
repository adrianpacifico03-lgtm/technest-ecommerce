(() => {
  const ASSISTANT_CONFIG = {
    storeName: "TECHNEST",
    gcashNumber: "09XX-XXX-XXXX",
    gcashAccount: "TECHNEST Store"
  };

  function buildReply(promptText) {
    const q = (promptText || "").toLowerCase().trim();

    if (!q) {
      return `Ask me anything about ${ASSISTANT_CONFIG.storeName} accessories, direct GCash checkout, or order tracking.`;
    }
    if (q.includes("gcash") || q.includes("pay") || q.includes("payment") || q.includes("qr")) {
      return (
        `We accept direct GCash payments with no third-party payment gateway. ` +
        `Open your cart drawer to check your exact peso total, scan the GCash QR code or send to ` +
        `${ASSISTANT_CONFIG.gcashNumber} (${ASSISTANT_CONFIG.gcashAccount}), enter your GCash reference/sender details, ` +
        `and click "I Have Paid via GCash" to submit your order for verification.`
      );
    }
    if (q.includes("track") || q.includes("order") || q.includes("status") || q.includes("ord-")) {
      return (
        `You can check your order status using the Order Tracker form with your Order ID (for example, ORD-123456). ` +
        `Direct GCash orders start as "Pending GCash Verification" until payment is confirmed.`
      );
    }
    if (q.includes("stand") || q.includes("sleeve") || q.includes("cable") || q.includes("mousepad") || q.includes("pouch") || q.includes("product")) {
      return (
        `${ASSISTANT_CONFIG.storeName} offers everyday desk and mobile accessories like phone stands, ` +
        `15-inch laptop sleeves, 100W USB-C braided cables, XL desk mousepads, and cable organizer pouches. ` +
        `Browse the catalog and click "Add to Cart" on any available item.`
      );
    }
    return (
      `I can help with ${ASSISTANT_CONFIG.storeName} products, direct GCash checkout steps, and order tracking. ` +
      `What would you like to check?`
    );
  }

  function appendMessage(container, sender, text) {
    if (!container) return;
    const bubble = document.createElement("div");
    bubble.style.marginBottom = "0.6rem";
    bubble.style.padding = "0.55rem 0.75rem";
    bubble.style.borderRadius = "8px";
    bubble.style.background = sender === "You"
      ? "rgba(255,255,255,0.08)"
      : "rgba(255,255,255,0.03)";
    bubble.innerHTML = `<div style="font-size:0.78rem; font-weight:700; opacity:0.8;">${sender}</div><div style="font-size:0.88rem; margin-top:0.15rem;">${text}</div>`;
    container.appendChild(bubble);
    container.scrollTop = container.scrollHeight;
  }

  window.askTechnestAssistant = function askTechnestAssistant(customQuestion) {
    const input = document.getElementById("ai-chat-input") || document.getElementById("assistant-input");
    const log = document.getElementById("ai-chat-messages") || document.getElementById("assistant-messages");
    const question = typeof customQuestion === "string"
      ? customQuestion
      : (input ? input.value.trim() : "");

    if (!question) return;
    if (input && typeof customQuestion !== "string") input.value = "";

    appendMessage(log, "You", question);
    appendMessage(log, `${ASSISTANT_CONFIG.storeName} Assistant`, buildReply(question));
  };

  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("ai-chat-form") || document.getElementById("assistant-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        window.askTechnestAssistant();
      });
    }
  });
})();
