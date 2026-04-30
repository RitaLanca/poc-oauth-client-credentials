# 🔐 OAuth 2.0 Client Credentials Flow — Node.js POC

This project is a **Proof of Concept (POC)** demonstrating how to implement the **OAuth 2.0 Client Credentials Flow** using Node.js and Express.

The goal is to understand how **machine-to-machine (M2M) authentication** works and how a backend service can securely obtain and use an `access_token` to call a protected API.

---

## Objectives

- Understand the **Client Credentials flow**
- Implement token retrieval from Auth0 (`/oauth/token`)
- Call a protected API using an `access_token`
- Validate JWT tokens in a backend API

---

## What is Client Credentials Flow?

> A flow used for **service-to-service communication**, where no user is involved.

- No login
- No redirects
- No PKCE
- The token represents the **application**, not a user

---

## Architecture Overview

This POC is composed of three main components:

1. **Client (Node.js service)**
   - Machine to Machine Application - represents a program that interacts with an API where there is no user involved.
   - Requests an `access_token` from Auth0 using Client Credentials
   - Uses the token to call a protected API

2. **Auth Server (Auth0)**
   - Authenticates the client using `client_id` and `client_secret`
   - Issues a signed `access_token` (RS256)

3. **Resource Server (Express API)**
   - Exposes protected endpoints (e.g. `/api/protected-data`)
   - Validates incoming tokens:
     - Signature (via JWKS)
     - `issuer`
     - `audience`

---

## Tech Stack

- Node.js
- Express
- Auth0 (OAuth Provider)
- express-oauth2-jwt-bearer (JWT validation)

---

## Flow

```
  Client → POST /oauth/token (client_credentials)
  Auth0 → returns access_token
  Client → GET /protected (Authorization: Bearer token)
  API → validates token → returns response
```

## Setup

### 1. Clone the repository

```bash
git clone <repo-url>
cd <project>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a .env file:

```
AUTH0_DOMAIN=
AUTH0_CLIENT_ID=
AUTH0_CLIENT_SECRET=
API_AUDIENCE=
```

### 4. Run the server

```bash
npm run start-server
```

### 5. Run the client aplication

```bash
npm run start-client
```

## Current Status

✅ Token retrieval working
✅ API protected endpoint implemented
✅ JWT validation configured
