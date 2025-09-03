// auth.js
const users = {};

// Register new user
function register(req, res) {
  const { username, password } = req.body;
  if (users[username]) {
    return res.status(400).json({ error: "User already exists" });
  }
  users[username] = password;
  res.json({ message: "User registered successfully" });
}

// Login user
function login(req, res) {
  const { username, password } = req.body;
  if (users[username] && users[username] === password) {
    return res.json({ message: "Login successful", token: username });
  }
  res.status(401).json({ error: "Invalid credentials" });
}

// Middleware to verify user
function verifyUser(req, res, next) {
  const token = req.headers["authorization"];
  if (token && users[token]) {
    req.user = token;
    next();
  } else {
    res.status(403).json({ error: "Unauthorized" });
  }
}

module.exports = { register, login, verifyUser };
