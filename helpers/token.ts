import jwt from "jsonwebtoken";


// Function to create a token
export function createToken(payload, expiresIn = "1h") {
    const SECRET_KEY =  process.env.JWT_TOKEN; 
  return jwt.sign(payload, SECRET_KEY!, { expiresIn });
}

// Function to verify a token
export function verifyToken(token) {
  try {
    return jwt.verify(token, SECRET_KEY);
  } catch (err) {
    return null; // invalid token
  }
}
