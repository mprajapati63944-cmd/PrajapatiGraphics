Visit Website : <a href="https://prajapatigraphics.pages.dev/">Click Here</a>

# Prajapati Graphics Website

Landing page for **Prajapati Graphics**, a printing and graphic design shop in Sohna, Haryana (rated 4.9 on Google). Customers can browse services, see the shop location and hours, and send an order request. Each request is saved in a database and emailed to the shop owner.

Built with plain **HTML, CSS and JavaScript** (no framework, no build step), **Supabase** for the database and **Resend** for order emails.

## Features

- Responsive one-page design (mobile menu, works on phones)
- 32 printing services shown as icon cards (Font Awesome free icons)
- Order / quote form with name, phone, service and details
- Orders saved in Supabase, with an email to the owner for every new order
- Embedded Google Map, opening hours and click-to-call and WhatsApp buttons
- Falls back to opening WhatsApp if Supabase is not configured yet

## Project structure

```
.
├── index.html            # Page markup
├── style.css             # All styling
├── script.js             # Services list, mobile menu, order form logic
├── config.js             # Supabase URL and public (anon) key
├── logo-mark.png         # Logo and favicon
├── hero.png, about.png   # Section images
├── p1.png, p2.jpg, p3.jpg  # Portfolio images
└── supabase/
    ├── setup.sql                           # Creates the orders table and security rules
    └── functions/send-order-email/index.ts # Edge Function that emails new orders
```

The `supabase/` folder is for setup only. It does not need to be uploaded to your web host.

## How it works

```
Visitor fills form
      |
      v
script.js --POST--> Supabase "orders" table
                          |
                    Database Webhook (on Insert)
                          |
                          v
              Edge Function "send-order-email" --> Resend --> shop owner's inbox
```

## Setup

### 1. Supabase project

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor**, paste the contents of `supabase/setup.sql` and run it. This creates the `orders` table and lets the website insert rows only. It cannot read, change or delete orders.
3. Open **Project Settings > API** and copy the **Project URL** and the **anon / publishable key**.
4. Put both in `config.js`:

```js
const SUPABASE_URL = "https://YOUR-PROJECT.supabase.co";
const SUPABASE_ANON_KEY = "YOUR_ANON_OR_PUBLISHABLE_KEY";
```

### 2. Order emails (Resend + Edge Function + Webhook)

1. Create an account at [resend.com](https://resend.com) and make an API key (sending access).
2. In Supabase, open **Edge Functions** and create a function named `send-order-email`. Paste the contents of `supabase/functions/send-order-email/index.ts` and deploy.
3. In the function's **Secrets**, add:
   - `RESEND_API_KEY`: your Resend API key
   - `ORDER_EMAIL`: the email address that should receive orders
4. Create a **Database Webhook** (Integrations or Database section): table `orders`, event **Insert** only, type **Supabase Edge Functions**, function `send-order-email`.

Until you verify your own domain in Resend, emails are sent from `onboarding@resend.dev` and can only be delivered to the email address that owns the Resend account. After verifying a domain, change the `from` address in `index.ts`.

### 3. Run locally

No build step. Open `index.html` in a browser. The map, fonts and icons need an internet connection.

## Deployment

It is a static site, so any static host works (Cloudflare Pages, Netlify, GitHub Pages).

Upload `index.html`, `style.css`, `script.js`, `config.js` and the image files. Keep all of them in the same folder. Do not upload the `supabase/` folder.

## Customising

- **Services:** edit the `services` list at the top of `script.js`. Icon names come from [Font Awesome free icons](https://fontawesome.com/search?o=r&m=free).
- **Phone, WhatsApp, address, hours:** edit `index.html`. The WhatsApp number is also set in `script.js` (`WHATSAPP`).
- **Colours and fonts:** change the variables at the top of `style.css` (`:root`).
- **Reviews:** replace the three review cards in `index.html` with real customer reviews copied from Google Maps.
- **Portfolio:** replace `p1.png`, `p2.jpg` and `p3.jpg` with photos of the shop's own work.

## Security notes

- The Supabase **anon / publishable key** in `config.js` is meant to be public. It is safe only because Row Level Security is enabled and the website can only insert orders.
- **Never** commit your Supabase `service_role` key or your Resend API key. Keep those only in Supabase Secrets.
- Order data is visible only to you in the Supabase dashboard.

## Credits

- Icons: [Font Awesome Free](https://fontawesome.com)
- Fonts: Playfair Display and Poppins (Google Fonts)

## License

All rights reserved by Prajapati Graphics unless you add a license file.