# ShopSphere — E-commerce Capstone

A responsive demo e-commerce storefront built with modular vanilla JavaScript, HTML5 and CSS3.

## Features
- Modular JavaScript files (`data.js`, `store.js`, `router.js`, `app.js`)
- Client-side hash routing: Home, Shop, Product detail, Cart and About
- Product search, category filtering and price sorting
- Shopping cart with quantity updates and remove action
- Cart persistence with `localStorage`
- Responsive design, lazy-loaded product images and accessible labels
- SEO description, semantic page structure and deployment configuration

## Run locally
1. Extract this project.
2. Open the folder in VS Code.
3. Start a local server (VS Code Live Server is recommended).
4. Open the local URL shown by Live Server.

ES modules require a local web server; do not open `index.html` as a `file://` URL.

## Deploy on Netlify
1. Open https://app.netlify.com/drop
2. Sign in or create a free account.
3. Drag the extracted `shopsphere_capstone` folder into the drop area.
4. Wait for the deploy to finish. Netlify will provide a public URL.

## Deploy on Vercel
1. Push this folder to a GitHub repository.
2. Sign in at https://vercel.com and choose Add New → Project.
3. Import the repository.
4. Framework preset: Other. Build command: leave blank. Output directory: `.`.
5. Click Deploy.

## Deploy on GitHub Pages
1. Push the project files to a GitHub repository.
2. Open repository Settings → Pages.
3. Select Deploy from a branch, choose `main` and `/ (root)`, then Save.
4. Wait for the public Pages URL.

## Important notes
- This is a frontend capstone/demo, not a production commerce backend.
- Products are sample data. Cart is browser-local.
- Checkout is intentionally a demo. No real payments, authentication, order storage, inventory or admin panel are implemented.
- Product photos are served from Unsplash; an internet connection is needed for these remote images.
- For a real production store, add a secure backend, database, authentication, inventory and a payment provider such as Stripe or Razorpay. Never store payment secrets in frontend code.
