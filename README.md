# NovaCart - Modern Shopping Experience
**Internship:** Web Development Internship, Thiranex EduTech LLP
**Task 5:** Full-Stack Deployment & Project Architecture (capstone)
**Author:** Karthik B.

## Project overview
NovaCart is an e-commerce **product catalog** built with React, Vite and React Router. Visitors can browse products,
search, filter by category, sort, open a product page, manage a shopping cart and keep a wishlist.

It is a **frontend-only** application. There is **no backend of our own, no checkout, no payment and no user accounts**.
Product data comes live from the public [DummyJSON](https://dummyjson.com/products) API, and the cart and wishlist
are stored in the visitor's browser (localStorage). The products are sample data, not real items for sale.

## Features
- 7 routes with client-side routing (no page reloads): Home, Products, Product details (`/products/:id`), Cart, Wishlist, About, 404.
- Catalog: responsive cards (image, name, price, rating, category), search by name, category filter, sort (price low-high / high-low, name A-Z / Z-A, rating), skeleton loading state, empty-results state, "Show more" in steps of 24.
- Search, category and sort are kept in the URL (`/products?q=phone&category=laptops&sort=price-asc`), so Back, Forward, refresh and shared links restore the same view.
- Product details: image gallery, description, price, category, rating, stock, shipping/warranty/returns, customer reviews, Add to cart, Add to wishlist.
- Cart: add, remove, quantity + / - (1 to 10), subtotal, total, empty state, "Clear cart", persisted in localStorage.
- Wishlist: add/remove from cards or product page, links to product details, persisted in localStorage.
- Header with active link highlighting, cart and wishlist counters, mobile menu. Cart and wishlist stay in sync across browser tabs.
- Honest error handling: if the API is unreachable you see an error message with a **Try again** button, never invented products.
- Accessibility: semantic landmarks, skip link, focus moves to the page content after navigation, labelled controls, visible focus ring, live announcements ("added to cart"), keyboard operable, `prefers-reduced-motion` respected.

## Technology stack
| Part | Choice |
|---|---|
| UI | React 19 (function components, hooks, Context) |
| Build tool | Vite 8 with `@vitejs/plugin-react` |
| Routing | React Router 7 (`react-router-dom`) |
| Styling | Plain CSS with design tokens (custom properties), mobile-first |
| Data | Fetch API + async/await against DummyJSON |
| Storage | `window.localStorage` (cart and wishlist only; no sensitive data) |
Only 3 runtime dependencies (`react`, `react-dom`, `react-router-dom`) and 2 dev dependencies (`vite`, `@vitejs/plugin-react`).

## Architecture explanation
```
Browser -> React Router -> Page -> hooks / context -> service layer -> DummyJSON API
                                        |
                                        +-> localStorage (cart, wishlist)
```
- **Service layer (`src/services`)** is the only code that knows API URLs and JSON shapes. `apiClient.js` does the HTTP work once (timeout, HTTP status check, JSON parsing, friendly `ApiError` kinds). `productService.js` fetches products, validates and normalizes each one, and skips unusable items.
- **Context (`src/context`)** is the centralized state. `ProductsContext` loads the catalog once; `CartContext` and `WishlistContext` use reducers; `ToastContext` shows confirmations.
- **Hooks (`src/hooks`)**: `usePersistentReducer` (reducer + localStorage + cross-tab sync), `useProductDetails` (fetch one product, cancel on leave, cache), `useDocumentTitle`.
- **Utils (`src/utils`)**: pure functions for filtering/sorting, formatting, safe storage access and cleaning data read from storage.
- **Components** are small and reusable (`ProductCard`, `ProductGrid`, `QuantityControl`, `ErrorState`, ...). **Pages** are lazy-loaded.
- **Money** is calculated in whole cents to avoid floating-point errors (for example $0.10 + $0.20 = $0.30).
- **Cart and wishlist** store a small snapshot of each product (id, title, price, image, category, rating). The cart therefore still displays if the API is down. Because the price is a snapshot it could differ from the API if the API changes (limitation below).

## Folder structure
```
Thiranex-Task-5-Ecommerce-Capstone/
  public/            favicon.svg, robots.txt, _redirects (Netlify SPA fallback)
  src/
    assets/
    components/      Header, Footer, ProductCard, ProductGrid, ProductImage, Rating, CartItem, QuantityControl, Loader, StateMessages, Icon, ScrollManager
    context/         ProductsContext, CartContext, WishlistContext, ToastContext
    hooks/           usePersistentReducer, useProductDetails, useDocumentTitle
    pages/           Home, Products, ProductDetails, Cart, Wishlist, About, NotFound
    services/        apiClient.js, productService.js
    styles/          tokens.css, base.css, layout.css, components.css, pages.css
    utils/           catalog.js, constants.js, format.js, sanitize.js, storage.js
    App.jsx          routes + lazy loading
    main.jsx         providers + router
  index.html  package.json  vite.config.js  vercel.json  netlify.toml
  .env.example  .gitignore  README.md
```

## API documentation (external dependency)
The app depends on the public **DummyJSON** service. It needs no API key. Documentation: https://dummyjson.com/docs/products

| Used for | Request | Notes |
|---|---|---|
| Catalog | `GET https://dummyjson.com/products?limit=100&skip=0&select=id,title,description,category,price,rating,stock,brand,thumbnail,images,availabilityStatus` | Repeated with a growing `skip` until `total` products are loaded. Response: `{ products: [...], total, skip, limit }` |
| One product | `GET https://dummyjson.com/products/{id}` | Full product including `reviews`, `shippingInformation`, `warrantyInformation`, `returnPolicy`. Unknown id gives HTTP 404, shown as "Product not found" |

Prices are in US dollars. Product pictures are loaded from the URLs inside the API response.
If DummyJSON is down or slow (15 second timeout) the app shows an error with a **Try again** button.
To use another server that has the same response format, set `VITE_API_BASE_URL` (see `.env.example`); it is read at build time.
No secrets are used: anything beginning with `VITE_` is public in the browser.

## Installation and running locally
Requirements: **Node.js 20.19+ or 22.12+ (the current LTS from nodejs.org is fine)** from https://nodejs.org (LTS) and VS Code.
1. Extract the ZIP. In VS Code choose **File > Open Folder** and select `Thiranex-Task-5-Ecommerce-Capstone`.
2. Open the terminal (**Terminal > New Terminal**) and run:
   ```
   npm install
   npm run dev
   ```
3. Open the address shown (normally http://localhost:5173). Edits update the page automatically. You need an internet connection for the product data.
(The Live Server extension is not used for this project: it needs the Vite dev server or the built site with the routing fallback described below.)

## Production build
```
npm run build      # creates the dist/ folder (minified, code-split, hashed file names)
npm run preview    # serves dist/ locally at http://localhost:4173 (includes the SPA fallback)
```
The ZIP includes a ready-made `dist/` built with the default (real DummyJSON) API address. You can regenerate it with `npm run build`.

## Deployment (Vercel or Netlify)
Both services are configured already. Nothing is deployed yet: you must do it with your own accounts.

**Step 1 - put the code on GitHub (new, separate repository)**
1. Sign in at https://github.com, click **+ > New repository**, name it `thiranex-task-5-ecommerce-capstone`, choose **Public**, leave "Add a README" unticked, **Create repository**.
2. Install Git for Windows (https://git-scm.com) if you do not have it. In the VS Code terminal inside the project folder run (replace YOUR-USERNAME):
   ```
   git init
   git add .
   git commit -m "NovaCart capstone"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/thiranex-task-5-ecommerce-capstone.git
   git push -u origin main
   ```
   `.gitignore` keeps `node_modules` and `dist` out of the repository. (Alternative without Git: on the new repository page choose **uploading an existing file** and drag in everything EXCEPT `node_modules` and `dist`.)
3. Copy the repository address from the browser. This is the GitHub link to submit.

**Option A - Vercel**
1. Go to https://vercel.com, sign up with GitHub, click **Add New > Project** and import the repository.
2. Vercel detects Vite. Check: Build Command `npm run build`, Output Directory `dist`. No environment variables are needed. Click **Deploy**.
3. When it finishes, Vercel shows your live address (`https://....vercel.app`). `vercel.json` sends every path to `index.html` so React Router works on refresh.

**Option B - Netlify**
1. Go to https://app.netlify.com, sign up, click **Add new site > Import an existing project**, choose GitHub and the repository.
2. Build command `npm run build`, publish directory `dist` (also set in `netlify.toml`). Click **Deploy**.
3. `netlify.toml` and `public/_redirects` provide the routing fallback.

**Step 2 - verify the live site** (do not skip)
- Home page loads and shows products.
- Open `/products/1`, then press F5: the product page must still load.
- Open `/some-wrong-address`: the 404 page appears.
- F12 > Network: requests go to `dummyjson.com` and succeed.
- Add items to the cart, refresh: they are still there.

## Screenshots
Add your own screenshots after running the app (Windows: Win+Shift+S) and save them in a `screenshots/` folder:
- Home page - *(placeholder: screenshots/home.png)*
- Product catalog with filters - *(placeholder: screenshots/products.png)*
- Product details - *(placeholder: screenshots/details.png)*
- Cart - *(placeholder: screenshots/cart.png)*
- Mobile view - *(placeholder: screenshots/mobile.png)*

## Testing report
**Important limitation:** the environment where this project was built could not connect to `dummyjson.com`
(blocked by its network settings), so the **real API was not called during development testing**.
Instead, a small stand-in server that imitates the DummyJSON endpoints and response format
(including paging, `select`, HTTP 404, failures and deliberately broken product records) was used to test the
**production build** (`vite build` + `vite preview`) in real Google Chrome driven by Playwright. The stand-in server and test
scripts are not part of this project. This shows the app handles the documented response format; it does not prove the live
service behaves identically. **Run the checklist below with internet access before submitting.**

Automated results (28 December 2026):
- Functional suite: **76 of 76 checks passed**. Covers: Home loading, API requests (paging, `select`), top-rated list, search (case-insensitive, combined with category), category filter, all sort orders (full item set preserved), URL-based filter state, product details route and content, gallery, reviews rendered as text, invalid and unknown product ids, out-of-stock handling, 404 page, add to cart, remove, quantity + / - with limits (1 to 10), cent-exact totals (including $0.10 + $0.20), cart and wishlist persistence after refresh, corrupted localStorage recovery, cross-tab sync, wishlist to details navigation, browser Back/Forward, page titles, active nav state, focus after navigation.
- Resilience and quality suite: **54 of 54 checks passed**. Covers: HTTP 500 / invalid JSON / empty list / network failure error states with working Try again, details error state, loading skeletons, cart still shown when the API is down, broken-image fallback, code splitting (page code loads on demand), keyboard-only use, mobile menu (open, Escape, close on navigate), no horizontal overflow on 7 pages at 320, 375, 425, 768, 1024, 1440 and 1920 px, axe-core accessibility scans with no violations on every page and state (at 375 and 1280 px), no console errors.
- Lighthouse (production build, local server, stand-in API with tiny local images): Accessibility 100, Best Practices 100, SEO 100 and Performance 99-100 on Home, Products, Product details, Cart and About, mobile and desktop; layout shift 0. Real-world Performance will depend on the real DummyJSON image CDN and the visitor's network, so treat these numbers as indicative only.
- `npm run build` succeeds. Main JavaScript bundle about 87 kB gzipped; each page is a separate lazy chunk.

**Not tested:** the real DummyJSON API and image CDN, Edge, Firefox, Safari, real phones, screen readers, Windows, and the actual Vercel / Netlify deployment (including their routing fallback rules).

## Testing checklist (run on your computer with internet)
- [ ] `npm install` then `npm run dev`: Home loads with real products and pictures.
- [ ] F12 > Network: the `products?limit=100...` request returns 200 from dummyjson.com.
- [ ] Shop: search "phone", choose a category, try each sort option, clear filters.
- [ ] Search "zzzz": the empty results message appears.
- [ ] Open a product, switch pictures, Add to cart, Add to wishlist.
- [ ] Cart: + / - buttons, Remove, Clear cart; check the total by hand.
- [ ] Wishlist: open a saved product from it, remove one.
- [ ] Refresh: cart, wishlist and counters are unchanged.
- [ ] Browser Back / Forward move between pages without a full reload.
- [ ] Go to `/nothing-here`: 404 page. Refresh on `/products/1`: still works.
- [ ] Turn on offline mode (F12 > Network > Offline), reload `/products`: error + Try again; go online, click Try again.
- [ ] Phone width (F12 > Ctrl+Shift+M): menu button works, nothing scrolls sideways.
- [ ] Tab key only: skip link, search, buttons all reachable with a visible outline.
- [ ] `npm run build` then `npm run preview`: the built site works.
- [ ] After deploying: repeat the "verify the live site" list above.

## Known limitations
- No real checkout, payment, orders or accounts, by design. Prices are US dollars; no tax or shipping is calculated.
- Product data and images come from DummyJSON sample data and depend on that free third-party service being online.
- Cart and wishlist live only in one browser on one device. Cart prices are snapshots taken when the item was added.
- Search matches product names only.
- The "Featured" sort uses the order the API returns.
- Not tested in browsers other than Chrome, or on the real deployment (see Testing report).
