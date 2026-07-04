# TripVista — Software Requirements Specification

**Version:** 2.0 · **System:** TripVista Travel Planner

## 1. Functional Requirements

### FR-1: Health Check
The system SHALL expose GET /api/health returning HTTP 200 with status "ok", the service name, and the version.

### FR-2: List Trips
The system SHALL expose GET /api/trips returning HTTP 200 with a `trips` array and a `total` count. The catalog contains exactly 4 trips.

### FR-3: Get Trip by ID
The system SHALL expose GET /api/trips/{id}. For a known id (e.g. trip-1) it returns HTTP 200 with the trip. For an unknown id it SHALL return HTTP 404 with an error message.

### FR-4: Create Trip with Validation
The system SHALL expose POST /api/trips accepting destination, country, days, and pricePerDay. It SHALL return HTTP 201 with the created trip, where totalCost equals days multiplied by pricePerDay. Requests with a missing or invalid field SHALL be rejected with HTTP 400 and a list of validation errors. days must be between 1 and 90.

### FR-5: Update Trip Status
The system SHALL expose PUT /api/trips/{id} accepting a status of planned, booked, or completed. Any other status value SHALL be rejected with HTTP 400. Unknown trip ids SHALL return HTTP 404.

### FR-6: Delete Trip
The system SHALL expose DELETE /api/trips/{id} returning HTTP 204 with no body for a known id, and HTTP 404 for an unknown id.

### FR-7: User Authentication
The system SHALL expose POST /api/auth/login. Valid credentials (demo@tripvista.com / password123) SHALL return HTTP 200 with a token. Wrong credentials SHALL return HTTP 401. Requests missing email or password SHALL return HTTP 400.

### FR-8: Protected Bookings
The system SHALL expose GET /api/bookings. Requests without credentials SHALL be rejected with HTTP 401. Requests with a valid bearer token OR a valid x-api-key header SHALL return HTTP 200 with the bookings list.

### FR-9: Trip Pricing with Discount
The system SHALL expose GET /api/buggy-price returning the price of trip-1 as a NUMBER (200), and a discountedPrice equal to exactly 180 (10% discount applied once to a 200 base price), with currency USD.

### FR-10: Login Page
The web application SHALL provide a /login page with an email field, a password field, and a Sign In button. Successful login SHALL display a welcome message containing the token. Failed login SHALL display an error message.

### FR-11: Trips Page
The web application SHALL provide a /trips page that lists all 4 trips with destination, country, duration, price, and status.

### FR-12: Site Navigation
Every page SHALL display a navigation bar with links to Home, Trips, Login, and About.

## 2. Non-Functional Requirements

### NFR-1: Response Time
All API endpoints except /api/slow SHALL respond within 2 seconds under normal load.

### NFR-2: Reliability
All API endpoints except /api/flaky SHALL succeed deterministically for valid input.
