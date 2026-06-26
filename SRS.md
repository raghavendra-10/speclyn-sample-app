# Software Requirements Specification — TripVista

## Overview
TripVista is a full-stack trips management web application. Users can browse trips publicly and manage them when authenticated. The application includes a REST API backend and a multi-page HTML/JS frontend.

---

## Module 1: Health & System

### REQ-001: Health Check Endpoint
- The API must expose a `GET /api/health` endpoint
- The health endpoint must return HTTP 200 with `{ status: "ok", timestamp: "<ISO-date>" }`
- The health endpoint must be publicly accessible without authentication
- The timestamp field must be a valid ISO 8601 date-time string

---

## Module 2: Authentication

### REQ-002: User Login — Success
- Users must authenticate via `POST /api/auth/login` with `email` and `password`
- A successful login with `admin@tripvista.com` / `admin123` must return HTTP 200
- The login response must include a `token` field (string) and an `expiresIn` field (integer)
- The login response must include the authenticated user's email

### REQ-003: User Login — Validation
- Login with a missing `email` field must return HTTP 400
- Login with a missing `password` field must return HTTP 400
- Login with incorrect credentials must return HTTP 401
- The error response must include an `error` field describing the failure

### REQ-004: Login Page UI
- The application must serve a login page at `/login`
- The login page must contain an email input field with id="email"
- The login page must contain a password input field with id="password"
- The login page must contain a submit button with id="login-btn"
- Submitting with incorrect credentials must display an error message visible on the page
- Successful login must redirect the user to the home page (`/`)

---

## Module 3: Trip Browsing (Public)

### REQ-005: List All Trips
- The API must expose a `GET /api/trips` endpoint accessible without authentication
- The endpoint must return HTTP 200 with a JSON array
- The array must contain all available trips
- Each trip must include `id`, `title`, `destination`, `price`, and `status` fields
- The endpoint must return an empty array when no trips exist

### REQ-006: Get Trip by ID
- The API must expose a `GET /api/trips/{id}` endpoint accessible without authentication
- Requesting an existing trip by ID must return HTTP 200 with the trip object
- Requesting a non-existent trip ID must return HTTP 404 with an `error` field
- The trip object must include all required fields: id, title, destination, price, status

### REQ-007: Home Page UI
- The application must serve the home page at `/`
- The home page must display a list of trips fetched from `GET /api/trips`
- Each trip card must display the trip title, destination, and price
- Each trip card must contain a link to the trip detail page
- An authenticated user must see a "Create Trip" button on the home page

### REQ-008: Trip Detail Page UI
- The application must serve a trip detail page at `/trip/{id}`
- The trip detail page must display the trip title, destination, price, and status
- Requesting a detail page for a non-existent trip must show an appropriate error message
- An authenticated user must see a "Delete Trip" button on the detail page

---

## Module 4: Trip Management (Authenticated)

### REQ-009: Create Trip — Success
- Authenticated users must be able to create trips via `POST /api/trips`
- The request must include a `Bearer` token in the `Authorization` header
- The request body must contain `title` and `destination` fields
- A successful create must return HTTP 201 with the new trip object including a generated `id`
- The created trip must have `status: "active"` by default

### REQ-010: Create Trip — Validation
- Creating a trip without an Authorization header must return HTTP 401
- Creating a trip with a missing `title` field must return HTTP 400
- Creating a trip with a missing `destination` field must return HTTP 400
- The error response must include an `error` field describing the failure

### REQ-011: Create Trip Page UI
- The application must serve a create trip form at `/create`
- The create page must redirect unauthenticated users to `/login`
- The form must contain inputs for title (id="title"), destination (id="destination"), and price (id="price")
- The form must contain a submit button with id="create-btn"
- Successfully creating a trip must redirect the user to the home page

### REQ-012: Delete Trip — Success
- Authenticated users must be able to delete trips via `DELETE /api/trips/{id}`
- The request must include a `Bearer` token in the `Authorization` header
- A successful delete must return HTTP 204 with no response body
- The deleted trip must no longer appear in `GET /api/trips`

### REQ-013: Delete Trip — Validation
- Deleting a trip without an Authorization header must return HTTP 401
- Deleting a non-existent trip must return HTTP 404 with an `error` field

### REQ-014: Delete via UI
- Clicking "Delete Trip" on the detail page must show a confirmation dialog
- Confirming deletion must send `DELETE /api/trips/{id}` with the auth token
- After deletion, the user must be redirected to the home page
- The deleted trip must no longer appear in the trips list
