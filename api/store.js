const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyTzRo_MtE-UzMAkWFsUOlZPz9168MUWvDxvEuNx4aZvLkEVlZsW-MvQ045m1uy8c_q/exec";

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  try {
    if (req.method === "GET") {
      const params = new URLSearchParams(req.query || {});
      if (!params.get("action")) {
        params.set("action", "getStoreData");
      }

      const upstream = await fetch(`${SCRIPT_URL}?${params.toString()}`);
      const text = await upstream.text();
      return res
        .status(upstream.status)
        .setHeader("Content-Type", "application/json; charset=utf-8")
        .send(text);
    }

    if (req.method === "POST") {
      const body =
        typeof req.body === "string" ? req.body : JSON.stringify(req.body || {});

      const upstream = await fetch(SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body
      });
      const text = await upstream.text();
      return res
        .status(upstream.status)
        .setHeader("Content-Type", "application/json; charset=utf-8")
        .send(text);
    }

    return res.status(405).json({ status: "error", message: "Method not allowed" });
  } catch (err) {
    return res.status(500).json({
      status: "error",
      message: err && err.message ? err.message : "Store API proxy error"
    });
  }
}
