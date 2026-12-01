export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ status: "error", message: "Method not allowed" });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
    const promptText = String(body.message || body.prompt || "").trim();
    const q = promptText.toLowerCase();

    if (!promptText) {
      return res.status(400).json({
        status: "error",
        message: "Please provide a message or question."
      });
    }

    let reply =
      "TECHNEST offers everyday desk and mobile accessories—including phone stands, 15-inch laptop sleeves, 100W braided USB-C cables, XL desk mousepads, and cable organizer pouches—with direct GCash payment and order tracking.";

    if (q.includes("gcash") || q.includes("pay") || q.includes("payment") || q.includes("qr")) {
      reply =
        "Checkout uses direct GCash payment rather than a payment gateway: open your cart drawer, check your total in pesos, scan the GCash QR code or send directly to the listed GCash account, enter your GCash reference or sender name, and click \"I Have Paid via GCash\" to record your order for verification.";
    } else if (q.includes("track") || q.includes("order") || q.includes("status") || q.includes("ord-")) {
      reply =
        "You can track your order using your Order ID (such as ORD-123456). Direct GCash orders start in \"Pending GCash Verification\" status until payment is verified.";
    } else if (q.includes("stand") || q.includes("sleeve") || q.includes("cable") || q.includes("mousepad") || q.includes("pouch")) {
      reply =
        "Our catalog includes the Foldable Aluminum Desk Phone Stand, Padded Water-Resistant Laptop Sleeve (15\"), Braided USB-C to USB-C 100W Fast Cable (2m), Extended Anti-Fray Desk Mousepad (XL), and Modular Tech Cable & Charger Organizer Pouch.";
    }

    return res.status(200).json({
      status: "success",
      reply
    });
  } catch (err) {
    return res.status(500).json({
      status: "error",
      message: err && err.message ? err.message : "AI chat handler error"
    });
  }
}
