import jwt from "jsonwebtoken";

const COOKIE_NAME = "frostfall_token";

function getSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("JWT_SECRET must be set and at least 32 characters long.");
  }
  return secret;
}

export function createToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, name: user.name },
    getSecret(),
    { expiresIn: "7d" }
  );
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, getSecret());
  } catch {
    return null;
  }
}

export { COOKIE_NAME };
