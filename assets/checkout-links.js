/* walkintubs4less.com: optional online checkout links, one per tub.
   Today this list is empty, so every "Buy supply-only" button opens the order-request form
   (we then send a written order and a private invoice).
   To turn on online checkout for one tub, add a line with the tub's page name and the hosted
   checkout address (a Shopify checkout or cart link, or a Stripe payment link), for example:
     "hydro-dimensions-3052": "https://example.com/your-checkout-link",
   Only https links are used. The price on the checkout page must match the price on the tub page. */
window.W4L_CHECKOUT = {
};
