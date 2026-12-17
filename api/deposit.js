// Vercel serverless function: POST /api/deposit
// Creates a Stripe Checkout Session that HOLDS RM 100 on the customer's card (capture_method=manual).
// Nothing is charged until the shop clicks "Capture" in the Stripe Dashboard; "Cancel" releases the hold.
// A card hold lasts up to 7 days (Visa/Mastercard online). After that Stripe releases it on its own.
// The secret key lives only in Vercel: Settings > Environment Variables > STRIPE_SECRET_KEY (sk_live_/sk_test_ or a restricted rk_live_/rk_test_ key with Checkout Sessions: write).
// Never put the key in this repository.

const AMOUNT_SEN = 10000; // RM 100.00, fixed on the server: the browser cannot change it
const CURRENCY = "myr";

function clean(v, max) {
  return String(v == null ? "" : v).replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max || 200);
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "method_not_allowed" });
  }
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key || !/^(sk|rk)_(live|test)_/.test(key)) {
    // no key yet: the website falls back to the Stripe Payment Link
    return res.status(503).json({ error: "no_key" });
  }

  let b = req.body || {};
  if (typeof b === "string") { try { b = JSON.parse(b); } catch (e) { b = {}; } }

  const ref = /^LN-[A-Z0-9]{4,10}$/.test(b.ref || "") ? b.ref : "LN-" + Date.now().toString(36).slice(-6).toUpperCase();
  const email = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/.test(b.email || "") ? b.email : "";
  const host = clean(req.headers["x-forwarded-host"] || req.headers.host, 100);
  const site = /^[a-z0-9.-]+(:\d+)?$/i.test(host) ? "https://" + host : "https://www.langkawinicescooter.com";

  const f = new URLSearchParams();
  f.append("mode", "payment");
  f.append("allowed_payment_method_types[0]", "card"); // only cards can be held and released
  f.append("line_items[0][quantity]", "1");
  f.append("line_items[0][price_data][currency]", CURRENCY);
  f.append("line_items[0][price_data][unit_amount]", String(AMOUNT_SEN));
  f.append("line_items[0][price_data][product_data][name]", "Refundable deposit (card hold) · " + ref);
  f.append("line_items[0][price_data][product_data][description]", "RM 100 is held on your card, not charged. Released when you return the vehicle.");
  f.append("payment_intent_data[capture_method]", "manual");
  f.append("payment_intent_data[description]", "Deposit hold " + ref + " · " + clean(b.vehicle, 60));
  f.append("client_reference_id", ref);
  if (email) f.append("customer_email", email);
  const meta = {
    ref: ref,
    vehicle: clean(b.vehicle, 80),
    pickup: clean(b.pickup, 40),
    return: clean(b.ret, 40),
    place: clean(b.place, 120),
    name: clean(b.name, 80),
  };
  for (const k in meta) {
    if (!meta[k]) continue;
    f.append("metadata[" + k + "]", meta[k]);
    f.append("payment_intent_data[metadata][" + k + "]", meta[k]);
  }
  f.append("success_url", site + "/?hold=ok&ref=" + encodeURIComponent(ref) + "#book");
  f.append("cancel_url", site + "/?hold=cancel&ref=" + encodeURIComponent(ref) + "#book");

  try {
    const r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: { Authorization: "Bearer " + key, "Content-Type": "application/x-www-form-urlencoded" },
      body: f.toString(),
    });
    const j = await r.json();
    if (!r.ok || !j.url) {
      console.error("stripe error", r.status, j && j.error && j.error.message);
      return res.status(502).json({ error: "stripe_error" });
    }
    return res.status(200).json({ url: j.url, ref: ref, test: /^(sk|rk)_test_/.test(key) });
  } catch (e) {
    console.error("stripe fetch failed", e && e.message);
    return res.status(502).json({ error: "stripe_unreachable" });
  }
};
