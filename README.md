# Kamau Shop — GitHub Pages website

A mobile-friendly static shop website for Kamau Shop. It includes 17 supplied products and prices, product detail pages, category filters, search, a browser cart, and WhatsApp order handoff.

## Publish on GitHub Pages

1. Download and unzip this package.
2. Open your GitHub repository.
3. Upload **the contents of this folder** (not the outer folder) to the repository's main/root level.
4. Make sure `index.html` is at the repository root beside `products.json`, `app.js`, `product.html`, `product.js`, and `styles.css`.
5. Commit the files.
6. In GitHub, open **Settings → Pages** and choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
7. Open the Pages URL after deployment finishes.

## Important: add your real product photos

The `assets/products/` folder currently contains labelled placeholders, not product photos. Replace each SVG with your own photo by keeping the same filename, or edit the matching `image` field in `products.json`. Recommended: use JPG or WebP images, square crop, ideally 900 × 900 px. If changing the filename/format, update the matching `image` value in `products.json`.

## Product prices

All 17 selling and original prices are stored exactly as supplied in `products.json`. The site only shows a crossed-out original price and discount badge when the original price is higher than the selling price. Where the supplied original price is lower, the site does not claim a discount.

## WhatsApp orders

The visible contact number is `0102525574`. The WhatsApp link uses Kenya international format `254102525574`. Orders open WhatsApp with product, quantity and customer details for the customer to review and send. The shop should confirm stock, delivery fee, final total and payment instructions in the chat before the customer pays.

## Current limitations

- This is a static GitHub Pages site. It has no server, admin dashboard, stock database, customer account system, or online payment processing.
- Cart data is stored in the customer's browser.
- Reviews are not fabricated. New products display “No reviews yet”; there is no review-submission backend yet.
- Sizes/options are starter choices and must be confirmed with the shop.
- Delivery charges, availability and payment instructions are confirmed on WhatsApp.
