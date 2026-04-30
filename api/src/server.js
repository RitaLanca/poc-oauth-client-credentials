import dotenv from "dotenv";
import express from "express";
import { auth } from "express-oauth2-jwt-bearer";

dotenv.config();

const app = express();

const jwtCheck = auth({
  audience: process.env.API_AUDIENCE,
  issuerBaseURL: process.env.ISSUER_BASE_URL,
  // tokenSigningAlg: "RS256",
});

app.use(jwtCheck);

app.get("/api/protected-data", (req, resp) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return resp.status(401).json({ error: "Missing token" });
  }
  if (!authHeader.startsWith("Bearer ")) {
    return resp.status(401).json({ error: "Invalid token" });
  }

  const auth = req.auth;
  //  auth.header; // The decoded JWT header.
  //  auth.payload; // The decoded JWT payload.
  //  auth.token; // The raw JWT token.

  const data = [
    { id: 1, name: "Ana" },
    { id: 2, name: "Joana" },
  ];
  resp.json(data);
});

app.listen("8080", (error) => {
  if (!error) {
    console.log("App running on port 8080");
  } else {
    console.error(`An error occurred: ${error}`);
  }
});
