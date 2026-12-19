/* ==========================================================================
   ONE IPTV — SITE CONFIGURATION
   --------------------------------------------------------------------------
   This is the ONLY file you need to edit to change prices, plans, contact
   details and the film catalogue. Everything on the site reads from here.
   ========================================================================== */

window.ONE_IPTV_CONFIG = {

  /* ----------------------------------------------------------------------
     1. BRAND & CONTACT
     ---------------------------------------------------------------------- */
  brand: {
    name: "ONE IPTV",
    domain: "one-iptv.website",
    url: "https://www.one-iptv.website"
  },

  contact: {
    // Contact is WhatsApp-only. This is the number used for every wa.me link.
    whatsappNumber: "16615413954",       // no "+", international format
    hours: "Support available 7 days a week"
  },

  /* ----------------------------------------------------------------------
     2. CURRENCY
     ---------------------------------------------------------------------- */
  currency: {
    code: "USD",       // ISO code, used by Product/Offer schema   (2026-12-16: was GBP)
    symbol: "$",
    position: "before" // "before" => $19.99   |   "after" => 19.99 $
  },

  /* ----------------------------------------------------------------------
     3. CONNECTIONS (the +/- selector on each pricing card)
     ----------------------------------------------------------------------
     A "connection" is one device streaming at the same time. The first
     connection is charged at the plan's full price; every additional one is
     discounted by `extraDiscount`.

       total = basePrice × (1 + (1 − extraDiscount) × (connections − 1))

     With extraDiscount 0.15, a €40 plan with 3 connections costs
       40 × (1 + 0.85 × 2) = €108.00
     ---------------------------------------------------------------------- */
  connections: {
    min: 1,
    max: 5,
    default: 1,
    extraDiscount: 0.15,     // (old rule, no longer used)
    // 2026-12-17 (owner): each additional device costs 90% of the plan price (10% off),
    // total rounded to .99:  n = 1 -> price;  n > 1 -> round(price × (1 + 0.9 × (n − 1))) − 0.01
    extraRate: 0.9
  },

  /* ----------------------------------------------------------------------
     4. PLANS  —  EDIT YOUR PRICES HERE
     ----------------------------------------------------------------------
     `basePrice` is the price for ONE connection, as a NUMBER (not a string).

        basePrice: null     -> shows €XX.XX placeholder, no price in SEO data
        basePrice: 39.99    -> real price, stepper maths and Offer schema live

     `months`      = the paid term.
     `bonusMonths` = extra months given free on top (0 = none).
     ---------------------------------------------------------------------- */
  /* 2026-12-16: the streamly4k.com packs (USD). `tag` is shown next to the name. */
  plans: [
    {
      id: "monthly",
      name: "Monthly",
      months: 1,
      bonusMonths: 0,
      basePrice: 14.99,
      tag: "TRY IT",
      tagline: "1 month",
      badge: null,
      featured: false,
      features: [
        "25,000+ live TV channels",
        "100,000+ movies & series",
        "4K / FHD / HD quality",
        "All US & international channels",
        "Compatible with all devices",
        "TV guide (EPG)",
        "Netflix, Prime Video & more",
        "100% stable servers",
        "24/7 technical support",
        "Instant delivery"
      ]
    },
    {
      id: "basic",
      name: "Basic",
      months: 3,
      bonusMonths: 0,
      basePrice: 39.99,
      tag: "SAVE 11%",
      tagline: "3 months",
      badge: null,
      featured: false,
      features: [
        "25,000+ live TV channels",
        "100,000+ movies & series",
        "4K / FHD / HD quality",
        "All US & international channels",
        "Compatible with all devices",
        "TV guide (EPG)",
        "Netflix, Prime Video & more",
        "100% stable servers",
        "24/7 technical support",
        "Instant delivery"
      ]
    },
    {
      id: "standard",
      name: "Standard",
      months: 6,
      bonusMonths: 0,
      basePrice: 69.99,
      tag: "SAVE 22%",
      tagline: "6 months",
      badge: null,
      featured: false,
      features: [
        "25,000+ live TV channels",
        "100,000+ movies & series",
        "4K / FHD / HD quality",
        "All US & international channels",
        "Compatible with all devices",
        "TV guide (EPG)",
        "Netflix, Prime Video & more",
        "100% stable servers",
        "24/7 technical support",
        "Instant delivery"
      ]
    },
    {
      id: "premium",
      name: "Premium",
      months: 12,
      bonusMonths: 0,
      basePrice: 99.99,
      tag: "SAVE 44%",
      tagline: "12 months",
      badge: "Most Popular",
      featured: true,
      features: [
        "25,000+ live TV channels",
        "100,000+ movies & series",
        "4K / FHD / HD quality",
        "All US & international channels",
        "Compatible with all devices",
        "TV guide (EPG)",
        "Netflix, Prime Video & more",
        "100% stable servers",
        "24/7 technical support",
        "Instant delivery"
      ]
    }
  ],

  /* ----------------------------------------------------------------------
     5. FILM & SERIES SHOWCASE (TMDB)
     ----------------------------------------------------------------------
     Pulls live posters from The Movie Database so the catalogue section
     always looks current. If the API is unreachable the section falls back
     to the built-in category artwork, so the page never breaks.

     NOTE: this key is visible to anyone who views the page source — that is
     unavoidable for any browser-side API call. TMDB read keys are low risk
     (read-only, free, rate-limited) but you can rotate it any time at
     themoviedb.org → Settings → API.

     Attribution is required by TMDB's terms and is rendered under the rows.
     ---------------------------------------------------------------------- */
  tmdb: {
    enabled: true,
    apiKey: "eb88f8554c5c594b1b82a59672ee98f4",
    language: "en-US",
    imageBase: "https://image.tmdb.org/t/p/w342",
    backdropBase: "https://image.tmdb.org/t/p/w780",
    maxPerRow: 18,
    rows: [
      { id: "trending-movies", label: "Trending films", path: "/trending/movie/week", type: "movie" }
      // To show more rows again, add e.g.:
      // { id: "trending-series", label: "Popular series", path: "/trending/tv/week", type: "tv" },
      // { id: "top-movies", label: "Top rated films", path: "/movie/top_rated", type: "movie" }
    ]
  },

  /* ----------------------------------------------------------------------
     6. CHECKOUT
     ----------------------------------------------------------------------
     No card details are ever collected or stored by this website.

     mode options:
       "handoff"  — collect details, then send the order via WhatsApp or
                    email so you can invoice the customer manually. (default)
       "redirect" — collect details, then redirect to a hosted checkout URL
                    (Stripe Payment Link, PayPal, Paddle, Lemon Squeezy…).
       "endpoint" — POST the order as JSON to your own backend / form service.
     ---------------------------------------------------------------------- */
  checkout: {
    // Payment methods shown in the order modal (French labels).
    // action: "notify"   -> record the order (sheet + email) and show a
    //                       "we'll send you the payment details" confirmation.
    //         "whatsapp" -> open a pre-filled WhatsApp chat with the order.
    //         "redirect" -> send the customer to `url` (paste a Stripe/PayPal
    //                       hosted link). If url is empty it falls back to notify.
    paymentMethods: [
      { id: "card",     label: "Carte bancaire",   icon: "card",     action: "notify",   url: "" },
      { id: "crypto",   label: "Virement / Crypto", icon: "crypto",   action: "notify",   url: "" },
      { id: "whatsapp", label: "Via WhatsApp",     icon: "whatsapp", action: "whatsapp", url: "" }
    ],

    /* --------------------------------------------------------------------
       ORDER DELIVERY
       Every order is (1) saved to your Google Sheet AND (2) emailed to the
       address configured inside the Apps Script (google-sheet/Code.gs →
       NOTIFY_EMAIL). Paste the Apps Script web-app URL below. If the chosen
       payment method is "WhatsApp", the order also opens a WhatsApp chat.
       -------------------------------------------------------------------- */
    logEndpoint: "https://script.google.com/macros/s/AKfycbztudtvafjfhDworDH1Bw8p9P5f4_rSL68gEK-LC1fSlwLkx3_af5MkD5SMi90DIhAv/exec",

    secureNote: "Aucune donnée de carte n'est saisie sur ce site. Après votre commande, nous vous envoyons les instructions de paiement sécurisé."
  },

  /* ----------------------------------------------------------------------
     6b. WELCOME POPUP
     Opens the order form on a chosen plan shortly after the page loads.
       enabled  – master switch, set to false to turn the popup off
       planId   – which plan the form opens on ("premium", "standard", ...)
       delayMs  – wait before it appears
       showOnce – "session" (once per browser session), "day", or "always"
       message  – line shown above the order summary (leave "" to hide it)
     ---------------------------------------------------------------------- */
  promo: {
    enabled: false,
    planId: "premium",
    delayMs: 7000,
    showOnce: "session",

    // Every line of the popup. Edit or translate here — no HTML to touch.
    badge: "Premium offer",
    line1: "A full year in one go,",
    line2: "and nothing left to pay",
    lead: "Our 12-month plan, settled with a single payment.",
    points: [
      ["12 months", "covered by one payment"],
      ["The price does not move", "for the whole period, and nothing renews on its own"],
      ["Extra devices at 10% off", "each additional device is 90% of the plan price"]
    ],
    perMonth: "Works out at {permonth} a month across {totalmonths} months",
    formLabel: "Leave your details and we will come back to you",
    namePlaceholder: "Full name",
    emailPlaceholder: "Email address",
    phonePlaceholder: "WhatsApp number",
    cta: "Order the Premium plan",
    compare: "Compare all four plans"
  },

  /* ----------------------------------------------------------------------
     7. TRUST LINE (hero)
     ---------------------------------------------------------------------- */
  trustPoints: ["Simple", "Fast", "Flexible", "Multi-Device"]
};
