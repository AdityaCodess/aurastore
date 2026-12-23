# AURA - https://aurastorefs.netlify.app/

Full-stack e-commerce web app built with React, Redux, Tailwind CSS, Node.js, Express, and MongoDB Atlas. Products are seeded into Atlas, prices are shown in INR, and Cart/Favorites persist in the database with toast notifications.

## What's inside

- **Catalog & Filtering:** Browse all products, filter by category, or search directly from the header.
- **Product Details:** Dedicated page with ratings, descriptions, quantity picker, and delivery/payment info.
- **Persistent Cart & Favorites:** Add/remove items and update quantities—everything saves to MongoDB Atlas and shows toast feedback.
- **API Docs & Logging:** Interactive Swagger UI at `/api-docs` plus request/action logging middleware.
- **Unit Tests:** Basic frontend coverage with Vitest + React Testing Library.

## Stack

- **Frontend:** React (Vite), Redux + `redux-thunk`, React Router DOM, Tailwind CSS v3.4, `react-icons` (deployed on Netlify)
- **Backend:** Node.js, Express.js, Mongoose, MongoDB Atlas, Swagger/OpenAPI (`swagger-ui-express` + `yamljs`), `cors`, `dotenv` (deployed on Render)

## Folder structure

```text
aura-store/
  frontend/
    src/
      components/
        Header.jsx
        Footer.jsx
        Hero.jsx
        Features.jsx
        Faq.jsx
        Modal.jsx
        Filter.jsx
        ProductCard.jsx
        Toast.jsx
      pages/
        Home.jsx
        Product.jsx
        Cart.jsx
        Wishlist.jsx
        Login.jsx
      redux/
        store.js
        products.js
        cart.js
        wishlist.js
        toast.js
      utils/
        api.js
        price.js
        storage.js
      tests/
        ProductCard.test.jsx
        Login.test.jsx
      App.jsx
      index.css
      main.jsx
    package.json
  backend/
    models/
      Product.js
      Cart.js
      Favorite.js
    controllers/
      products.js
      cart.js
      favorites.js
    routes/
      products.js
      cart.js
      favorites.js
    middleware/
      logger.js
      error.js
    utils/
      seed.js
    docs/
      swagger.yaml
    app.js
    index.js
    package.json
  README.md
