/* Worker Cloudflare : crée les sessions de paiement Stripe (Checkout intégré).
   Variables à définir dans Cloudflare (Settings > Variables and Secrets) :
     STRIPE_SECRET_KEY       (secret)   clé secrète Stripe : sk_test_… puis sk_live_…
     STRIPE_PUBLISHABLE_KEY  (texte)    clé publique Stripe : pk_test_… puis pk_live_…
*/

/* Catalogue : les prix sont décidés ICI, jamais par le navigateur du visiteur. */
const PRODUITS = {
  a4:    { nom: "Tirage A4 (21 × 29,7 cm)",  prix: 69, livraison: true  },
  a3:    { nom: "Tirage A3 (29,7 × 42 cm)",  prix: 90, livraison: true  },
  a2:    { nom: "Tirage A2 (42 × 59,4 cm)",  prix: 139, livraison: true  },
  perso: { nom: "Fichier HD — usage personnel", prix: 15, livraison: false }
};
/* Frais de port en euros, ajoutés aux tirages (0 = livraison offerte). À régler. */
const FRAIS_DE_PORT_EUR = 0;
const PAYS_LIVRAISON = ["FR","BE","CH","LU","DE","ES","IT","NL","PT","AT","IE","GB"];

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/config") {
      return json({ publishableKey: env.STRIPE_PUBLISHABLE_KEY || "" });
    }

    if (url.pathname === "/api/checkout" && request.method === "POST") {
      if (!env.STRIPE_SECRET_KEY) return json({ error: "Paiement non configuré" }, 503);
      let d;
      try { d = await request.json(); } catch (e) { return json({ error: "Requête invalide" }, 400); }
      const prod = PRODUITS[d.produit];
      if (!prod) return json({ error: "Produit inconnu" }, 400);
      const photo = String(d.photo || "").slice(0, 120);
      const titre = String(d.titre || "").replace(/[\r\n]+/g, " ").slice(0, 120);
      let image = "";
      try {
        const u = new URL(String(d.image || ""), url.origin);
        if (u.origin === url.origin && u.pathname.startsWith("/assets/img/")) image = u.href;
      } catch (e) {}

      const p = new URLSearchParams();
      p.set("mode", "payment");
      p.set("ui_mode", "embedded");
      p.set("return_url", url.origin + "/?paiement=ok&session_id={CHECKOUT_SESSION_ID}");
      p.set("client_reference_id", (d.produit + "__" + photo).slice(0, 200));
      p.set("line_items[0][quantity]", "1");
      p.set("line_items[0][price_data][currency]", "eur");
      p.set("line_items[0][price_data][unit_amount]", String(prod.prix * 100));
      p.set("line_items[0][price_data][product_data][name]", (titre ? titre + " — " : "") + prod.nom);
      p.set("line_items[0][price_data][product_data][description]", "Romain Malet — photographie de nature");
      if (image) p.set("line_items[0][price_data][product_data][images][0]", image);
      p.set("metadata[photo]", titre || photo);
      p.set("metadata[photo_id]", photo);
      p.set("metadata[produit]", prod.nom);
      p.set("payment_intent_data[metadata][photo]", titre || photo);
      p.set("payment_intent_data[metadata][produit]", prod.nom);
      p.set("payment_intent_data[description]", (titre ? titre + " — " : "") + prod.nom);
      if (prod.livraison) {
        PAYS_LIVRAISON.forEach((c, i) => p.set("shipping_address_collection[allowed_countries][" + i + "]", c));
        p.set("shipping_options[0][shipping_rate_data][type]", "fixed_amount");
        p.set("shipping_options[0][shipping_rate_data][display_name]", "Livraison incluse");
        p.set("shipping_options[0][shipping_rate_data][fixed_amount][amount]", String(Math.round(FRAIS_DE_PORT_EUR * 100)));
        p.set("shipping_options[0][shipping_rate_data][fixed_amount][currency]", "eur");
      }

      const r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
        method: "POST",
        headers: { "Authorization": "Bearer " + env.STRIPE_SECRET_KEY, "Content-Type": "application/x-www-form-urlencoded" },
        body: p
      });
      const s = await r.json();
      if (!r.ok) return json({ error: (s.error && s.error.message) || "Erreur Stripe" }, 502);
      return json({ clientSecret: s.client_secret });
    }

    return env.ASSETS.fetch(request);
  }
};
