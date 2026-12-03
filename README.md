# Flipkart Storefront

Mobile-first storefront foundation for the Flipkart project.

## Included
- Responsive home page with search, category shortcuts, promotional carousel, product shelves, wishlist and cart interactions.
- Separate `/admin` dashboard shell.
- Supabase public catalogue connection using a browser-safe publishable key.
- Initial database migration under `supabase/migrations/`.
- Netlify SPA redirects.

## Deploy
Deploy this repository to Netlify with the publish directory set to the repository root. This is a static site and does not need a build command.

## Supabase
Project ref: `zexzrkaiqrlabnvkmvsn`

The public browser configuration is in `config.js`. It contains only a publishable key. Never put a service-role or secret key in frontend code.

The database migration creates categories, products, banners, profiles, addresses, orders, order items and wishlist tables with RLS. No admin user is created or granted access automatically. Admin privileges must be assigned securely through Supabase Auth app_metadata by a trusted owner/server-side process.

## Preview limitations
The product cards currently show clearly illustrative demo content until authorized catalogue data and product images are added. Customer sign-in, trusted server-side checkout, payment collection, stock reservation, shipping integration, supplier purchase workflow and production admin authentication are not yet enabled. Do not use the preview to accept real orders or payments.

Use Flipkart brand assets, logos and supplier catalogue data only within the exact scope of written permission and brand guidelines from the rights holder.