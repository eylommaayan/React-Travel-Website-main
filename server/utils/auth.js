import jwt from "jsonwebtoken";

function getSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET is undefined");
  return secret;
}

export function createToken(user) {
  return jwt.sign(
    { sub: user._id.toString(), username: user.username, role: user.role },
    getSecret(),
    { expiresIn: "7d" },
  );
}

export function verifyToken(token) {
  return jwt.verify(token, getSecret());
}
