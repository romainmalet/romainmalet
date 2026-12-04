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
  perso: { nom: "Fichier HD — usage personnel", prix: 25, livraison: false }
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
        lignes.push({ id: it.produit, prod, qty, photo, titre, image });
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

      /* Fichier HD personnel : case « J'accepte les conditions » dans le paiement ; Stripe garde la preuve (date, e-mail, commande).
         Demande que l'adresse des conditions soit renseignée dans Stripe (Paramètres > Informations légales). */
      const avecConsent = lignes.some((l) => l.id === "perso");
      const corps = new URLSearchParams(p);
      if (avecConsent) {
        corps.set("consent_collection[terms_of_service]", "required");
        corps.set("custom_text[terms_of_service_acceptance][message]", "J'accepte les [conditions de licence](" + url.origin + "/conditions) : usage personnel et non commercial uniquement.");
      }
      const envoyer = (body) => fetch("https://api.stripe.com/v1/checkout/sessions", {
        method: "POST",
        headers: { "Authorization": "Bearer " + env.STRIPE_SECRET_KEY, "Content-Type": "application/x-www-form-urlencoded" },
        body
      });
      let r = await envoyer(corps);
      let s = await r.json();
      /* Si l'adresse des conditions n'est pas encore réglée dans Stripe, on ne bloque pas la vente. */
      if (!r.ok && avecConsent && /terms of service/i.test((s.error && s.error.message) || "")) {
        r = await envoyer(p);
        s = await r.json();
      }
      if (!r.ok) return json({ error: (s.error && s.error.message) || "Erreur Stripe" }, 502);
      return json({ clientSecret: s.client_secret });
    }

    return env.ASSETS.fetch(request);
  }
};
