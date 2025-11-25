require("dotenv").config(); // aman untuk Cloud Run: kalau tidak ada .env, ya di-skip

const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const { createProxyMiddleware } = require("http-proxy-middleware");
const { authMiddleware } = require("./auth");

const app = express();

// --- Middleware global ---
app.use(cors());
app.use(express.json());
app.use(morgan("combined")); // logging

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || "60000", 10), // default 1 menit
  max: parseInt(process.env.RATE_LIMIT_MAX || "60", 10), // default 60 req/menit
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(limiter);

// --- Health check (dipakai Cloud Run / monitoring) ---
app.get("/healthz", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// --- Proxy ke microservices ---
// URL service dibaca dari env, supaya fleksibel antara local & cloud
const userServiceUrl = process.env.USER_SERVICE_URL;
const orderServiceUrl = process.env.ORDER_SERVICE_URL;

// Contoh: semua route /users/* diarahkan ke user-service
app.use(
  "/users",
  authMiddleware, // kalau mau public, middleware ini bisa dihapus per-route
  createProxyMiddleware({
    target: userServiceUrl,
    changeOrigin: true,
    pathRewrite: {
      "^/users": "", // /users/profile -> /profile di user-service
    },
  })
);

// Contoh: semua route /orders/* diarahkan ke order-service
app.use(
  "/orders",
  authMiddleware,
  createProxyMiddleware({
    target: orderServiceUrl,
    changeOrigin: true,
    pathRewrite: {
      "^/orders": "", // /orders/list -> /list di order-service
    },
  })
);

// default 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Not found in gateway" });
});

// start server
const PORT = process.env.PORT || 8080; // Cloud Run default 8080
app.listen(PORT, () => {
  console.log(`API Gateway listening on port ${PORT}`);
});
