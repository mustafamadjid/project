
const express = require("express");
const app = express();

app.use(express.json());

app.get("/list", (req, res) => {
  res.json({
    service: "order-service",
    message: "Order list retrieved",
    orders: [
      { id: 101, item: "Keyboard", qty: 1 },
      { id: 102, item: "Mouse", qty: 2 },
    ],
  });
});

app.get("/healthz", (req, res) => {
  res.json({ status: "ok", service: "order-service" });
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => {
  console.log(`Order Service running on port ${PORT}`);
});
