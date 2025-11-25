const express = require("express");
const app = express();

app.use(express.json());

app.get("/profile", (req, res) => {
  res.json({
    service: "user-service",
    message: "User profile retrieved",
    user: {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
    },
  });
});

app.get("/healthz", (req, res) => {
  res.json({ status: "ok", service: "user-service" });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`User Service running on port ${PORT}`);
});
