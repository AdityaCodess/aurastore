# AURA Backend API

RESTful API for the **AURA** e-commerce application, built with Node.js, Express.js, and MongoDB Atlas. It handles product cataloging, category filtering, persistent shopping cart and favorites management, request logging, centralized error handling, and interactive Swagger/OpenAPI documentation.

## Architecture

- **`index.js`**: Connects to MongoDB Atlas via Mongoose and starts the Express HTTP server.
- **`app.js`**: Configures middleware (`cors`, JSON parsing, request logger), mounts routes and Swagger UI (`/api-docs`), and attaches error handlers. (Strictly handles request/response—no database connection or server startup here.)
- **`models/`**: Mongoose schemas for `Product`, `Cart`, and `Favorite`.
- **`controllers/`**: Business logic for products, cart, and favorites with descriptive console logging.
- **`routes/`**: Express routers mapping endpoints to controllers.
- **`middleware/`**: Custom request logger (`logger.js`) and 404/global error handlers (`error.js`).
- **`utils/seed.js`**: One-time script to fetch products from the Fake Store API and seed them into MongoDB Atlas.
- **`docs/swagger.yaml`**: OpenAPI 3.0 specification served interactively at `/api-docs`.

## Folder Structure

```text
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
  .env
  .gitignore
  package.json
  README.md
```

## Environment Variables

Create a `.env` file in the `backend/` directory:

```env
PORT=3000
MONGO_URI=your_mongodb_atlas_connection_string
CLIENT_URL=http://localhost:5173
```

- `PORT`: Port for the Express server (defaults to `3000`).
- `MONGO_URI`: Your MongoDB Atlas connection string.
- `CLIENT_URL`: Allowed frontend origin(s) for CORS (comma-separated if multiple, e.g., localhost and your Netlify URL).

## Local Setup

1. **Install dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Seed the database (run once):**
   ```bash
   npm run seed
   ```
   This fetches products from the Fake Store API and populates your MongoDB Atlas `products` collection.

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Or for production:
   ```bash
   npm start
   ```

4. **Verify:**
   - API base URL: `http://localhost:3000`
   - Swagger UI docs: `http://localhost:3000/api-docs`

## API Endpoints

### Products
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/products` | Get all products sorted by ID |
| `GET` | `/products/categories` | Get all distinct product categories |
| `GET` | `/products/:category` | Get products filtered by category (e.g., `/products/electronics`) |
| `GET` | `/products/id/:id` | Get a single product by numeric ID |

### Cart
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/cart` | Get all items currently in the cart |
| `POST` | `/api/cart` | Add a product to the cart (increments quantity if already present) |
| `PATCH` | `/api/cart/:productId` | Update the quantity of a cart item |
| `DELETE` | `/api/cart/:productId` | Remove an item from the cart |

### Favorites
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/favorites` | Get all items saved in favorites |
| `POST` | `/api/favorites` | Add a product to favorites |
| `DELETE` | `/api/favorites/:productId` | Remove a product from favorites |

### Documentation & Health
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Health check returning service status |
| `GET` | `/api-docs` | Interactive Swagger UI documentation |

## Sample Request Bodies

**`POST /api/cart`**
```json
{
  "productId": 1,
  "title": "Fjallraven - Foldsack No. 1 Backpack",
  "price": 109.95,
  "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
  "category": "men's clothing",
  "qty": 1
}
```

**`POST /api/favorites`**
```json
{
  "productId": 1,
  "title": "Fjallraven - Foldsack No. 1 Backpack",
  "price": 109.95,
  "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
  "category": "men's clothing",
  "rating": {
    "rate": 3.9,
    "count": 120
  }
}
```

## Deployment (Render)

1. Push the repository to GitHub (ensure `.env` is ignored via `.gitignore`).
2. Create a new **Web Service** on Render pointing to your repo.
3. Configure:
   - **Root Directory:** `backend`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Add `MONGO_URI` and `CLIENT_URL` (your deployed Netlify URL, no trailing slash) under **Environment Variables**.
5. In MongoDB Atlas **Network Access**, ensure `0.0.0.0/0` is allowed so Render can connect.