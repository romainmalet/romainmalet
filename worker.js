/* Worker Cloudflare : crée les sessions de paiement Stripe (Checkout intégré).
   Variables à définir dans Cloudflare (Settings > Variables and Secrets) :
     STRIPE_SECRET_KEY       (secret)   clé secrète Stripe : sk_test_… puis sk_live_…
     STRIPE_PUBLISHABLE_KEY  (texte)    clé publique Stripe : pk_test_… puis pk_live_…
*/

/* Catalogue : les prix sont décidés ICI, jamais par le navigateur du visiteur. */
const PRODUITS = {
  a4:    { nom: "Tirage A4 (21 × 29,7 cm)",  prix: 69, livraison: true, marge: "marge blanche de 15 mm" },
  a3:    { nom: "Tirage A3 (29,7 × 42 cm)",  prix: 90, livraison: true, marge: "marge blanche de 30 mm" },
  a2:    { nom: "Tirage A2 (42 × 59,4 cm)",  prix: 139, livraison: true, marge: "marge blanche de 30 mm" },
  perso: { nom: "Fichier HD — usage personnel", prix: 25, livraison: false, licence: "usage personnel et non commercial" }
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
      /* Panier : d.items = [{produit, photo, titre, image, qty}] (ou, ancien format, une seule photo). */
      const brut = Array.isArray(d.items) ? d.items : [d];
      if (!brut.length || brut.length > 20) return json({ error: "Panier invalide" }, 400);
      const lignes = [];
      for (const it of brut) {
        const prod = PRODUITS[it.produit];
        if (!prod) return json({ error: "Produit inconnu" }, 400);
        const qty = Math.min(10, Math.max(1, parseInt(it.qty, 10) || 1));
        const photo = String(it.photo || "").slice(0, 120);
        const titre = String(it.titre || "").replace(/[\r\n]+/g, " ").slice(0, 120);
        let image = "";
        try {
          const u = new URL(String(it.image || ""), url.origin);
          if (u.origin === url.origin && u.pathname.startsWith("/assets/img/")) image = u.href;
        } catch (e) {}
        /* Fichier HD : la licence doit avoir été lue et confirmée (date envoyée par le navigateur). */
        let lic = "", licv = "";
        if (prod.licence) {
          const t = Date.parse(String(it.lic || ""));
          const now = Date.now();
          if (!t || t > now + 3600e3 || t < now - 90 * 864e5) return json({ error: "Licence du fichier HD à confirmer" }, 400);
          lic = new Date(t).toISOString();
          licv = String(it.licv || "").replace(/[^0-9A-Za-z.\-]/g, "").slice(0, 20);
        }
        lignes.push({ id: it.produit, prod, qty, photo, titre, image, lic, licv });
      }

      const p = new URLSearchParams();
      p.set("mode", "payment");
      p.set("ui_mode", "embedded");
      p.set("return_url", url.origin + "/?paiement=ok&session_id={CHECKOUT_SESSION_ID}");
      p.set("client_reference_id", (lignes.length === 1 ? lignes[0].id + "__" + lignes[0].photo : "panier").slice(0, 200));
      lignes.forEach((l, i) => {
        const nom = (l.titre ? l.titre + " — " : "") + l.prod.nom;
        const k = "line_items[" + i + "]";
        p.set(k + "[quantity]", String(l.qty));
        p.set(k + "[price_data][currency]", "eur");
        p.set(k + "[price_data][unit_amount]", String(l.prod.prix * 100));
        p.set(k + "[price_data][product_data][name]", nom);
        p.set(k + "[price_data][product_data][description]", "Romain Malet — photographie de nature" + (l.prod.marge ? " · " + l.prod.marge : ""));
        if (l.image) p.set(k + "[price_data][product_data][images][0]", l.image);
      });
      const resume = lignes.map((l) => l.qty + " × " + (l.titre || l.photo) + " — " + l.prod.nom).join(" | ").slice(0, 490);
      /* Preuve d'acceptation de la licence : visible dans le tableau de bord Stripe, sur la session et sur le paiement. */
      const licences = lignes.filter((l) => l.lic);
      if (licences.length) {
        const preuve = ("Licence « " + licences[0].prod.licence + " » acceptée — " +
          licences.map((l) => (l.titre || l.photo) + " le " + l.lic + (l.licv ? " (texte v" + l.licv + ")" : "")).join(" | ") +
          " — commande créée le " + new Date().toISOString()).slice(0, 490);
        p.set("metadata[licence]", preuve);
        p.set("payment_intent_data[metadata][licence]", preuve);
      }
      p.set("metadata[commande]", resume);
      p.set("payment_intent_data[metadata][commande]", resume);
      p.set("payment_intent_data[description]", resume.slice(0, 300));
      if (lignes.some((l) => l.prod.livraison)) {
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
