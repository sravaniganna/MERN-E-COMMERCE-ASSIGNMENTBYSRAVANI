Clothing Brand E-Commerce Web App (MERN Stack)

How to run:

1) Backend (server)
-------------------
cd server
cp .env.example .env   # then edit .env to set MONGO_URI, JWT_SECRET, email SMTP settings
npm install
npm run dev            # or: npm start

The server will start on http://localhost:5000
Demo products (20+) are auto-seeded into MongoDB on first run.

2) Frontend (client)
--------------------
Open a new terminal:

cd client
cp .env.example .env   # adjust VITE_API_URL if needed
npm install
npm run dev

The React app will be available on http://localhost:5173

Login / Register, browse products, filter + search, add to cart, checkout,
and view orders. After checkout, an order confirmation email is sent using
Nodemailer (if SMTP is configured correctly).
