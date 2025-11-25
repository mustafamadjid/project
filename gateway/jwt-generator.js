const jwt = require("jsonwebtoken");

// ⚠️ HARUS sama dengan JWT_SECRET di .env (hanya untuk local dev!)
const JWT_SECRET = process.env.JWT_SECRET || "halamadrid-y-nadamas";

console.log("SECRET yang dipakai untuk generate token:", JWT_SECRET);

// Payload bebas, ini hanya contoh
const payload = {
  userId: 1,
  name: "John Doe",
  role: "user",
};

// Option token
const options = {
  expiresIn: "1h", // token berlaku 1 jam
};

const token = jwt.sign(payload, JWT_SECRET, options);

console.log("Generated JWT token:\n");
console.log(token);
console.log("\nUse it in Authorization header as:");
console.log(`Authorization: Bearer ${token}`);
