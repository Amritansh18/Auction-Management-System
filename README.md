# Online Auction Management System

A beginner-level backend REST API project that lets users register, log in, create auctions, and place bids on items. Built with Node.js, Express, and MongoDB to practice authentication, CRUD operations, and basic business logic like bid validation.

This is a REST API project, not a real-time system — bids and auction updates happen through regular HTTP requests, not WebSockets.

## Features

- User registration and login
- Passwords hashed with bcrypt before being stored
- JWT-based authentication for protected routes
- Logged-in users can create auctions
- Anyone can view auctions
- Logged-in users can place bids on auctions
- Backend validates that a new bid is higher than the current highest bid
- Sellers are blocked from bidding on their own auctions
- Auctions can be closed, and the highest bidder is automatically selected as the winner
- Users can delete their own auctions

## Technologies Used

- **Node.js** – JavaScript runtime for the backend
- **Express.js** – Web framework for building the REST API
- **MongoDB** – NoSQL database for storing data
- **Mongoose** – ODM for modeling MongoDB data
- **JWT (jsonwebtoken)** – For handling user authentication
- **bcrypt.js** – For hashing passwords
- **Postman** – For testing API endpoints
- **MongoDB Compass** – For viewing and managing database data

## Project Structure

```
auction-backend/
├── controllers/
│   ├── authController.js
│   └── auctionController.js
├── middleware/
│   └── authMiddleware.js
├── models/
│   ├── User.js
│   ├── Auction.js
│   └── Bid.js
├── routes/
│   ├── authRoutes.js
│   └── auctionRoutes.js
├── .env
├── .gitignore
├── package.json
└── server.js
```

## How It Works

The basic flow of the app looks like this:

```
User → Login → JWT Authentication → Create/View Auction → Place Bid → Validate Bid → Store in MongoDB → Close Auction → Select Winner
```

1. A user registers or logs in.
2. On login, the server returns a JWT token.
3. The user includes this token in the request header to access protected routes.
4. Logged-in users can create auctions or view existing ones.
5. Users can place bids on auctions (except their own).
6. The backend checks if the new bid is higher than the current highest bid before accepting it.
7. All data (users, auctions, bids) is stored in MongoDB.
8. When an auction is closed, the highest bidder is marked as the winner.

## API Endpoints

### Authentication

| Method | Endpoint             | Purpose                  |
|--------|-----------------------|---------------------------|
| POST   | /api/auth/register    | Register a new user       |
| POST   | /api/auth/login       | Log in and get a JWT token|

### Auctions

| Method | Endpoint                      | Purpose                              |
|--------|--------------------------------|----------------------------------------|
| GET    | /api/auctions                 | Get a list of all auctions             |
| GET    | /api/auctions/:id             | Get details of a single auction        |
| POST   | /api/auctions                 | Create a new auction (auth required)   |
| POST   | /api/auctions/:id/bids        | Place a bid on an auction (auth required) |
| PUT    | /api/auctions/:id/close       | Close an auction and select a winner   |
| DELETE | /api/auctions/:id             | Delete your own auction (auth required)|

## Database

The project uses three main collections in MongoDB:

- **Users** – Stores user details like name, email, and hashed password.
- **Auctions** – Stores auction details such as title, description, starting price, current highest bid, seller, and status (open/closed).
- **Bids** – Stores each bid placed, including the bid amount, the bidder, and a reference to the auction it belongs to.

These collections are connected using MongoDB ObjectId references. For example, an Auction stores the seller's User ID, and each Bid stores references to both the Auction and the User who placed it.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/your-username/auction-backend.git
cd auction-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create a `.env` file

Create a `.env` file in the root folder and add the following (use your own values):

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 4. Run the project

```bash
npm start
```

The server should now be running on `http://localhost:5000` (or whichever port you set in `.env`).

## Testing

All API endpoints were tested manually using **Postman**. You can import the routes into Postman, add the JWT token in the `Authorization` header (as a Bearer token) for protected routes, and test the register/login/auction/bid flows.

## Author

**Amritansh**
