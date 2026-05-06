# Room Booking & Reservation System

This is a full-stack Room Booking & Reservation System built using Node.js, Express.js, MongoDB, and React. The application follows the MVC architecture, ensuring a clean separation of concerns between the frontend and backend.

## Project Structure

```
room-booking-system
├── client                # Frontend React application
│   ├── public            # Static files
│   ├── src               # Source files
│   │   ├── components     # React components
│   │   ├── pages          # Application pages
│   │   ├── context        # Context API for state management
│   │   ├── hooks          # Custom hooks
│   │   ├── services       # API service functions
│   │   ├── utils          # Utility functions
│   │   ├── App.jsx        # Main application component
│   │   └── main.jsx       # Entry point of the React application
│   ├── .env              # Environment variables for React
│   ├── index.html        # Main HTML file
│   └── package.json      # React app dependencies
├── server                # Backend Node.js application
│   ├── src               # Source files
│   │   ├── config        # Configuration files
│   │   ├── controllers    # Request handlers
│   │   ├── middleware     # Middleware functions
│   │   ├── models         # Mongoose models
│   │   ├── routes         # API routes
│   │   └── app.js         # Express application setup
│   ├── .env              # Environment variables for server
│   ├── server.js         # Entry point of the server
│   └── package.json      # Server dependencies
├── .gitignore            # Git ignore file
└── README.md             # Project documentation
```

## Features

- User authentication (registration and login)
- Room listing and details
- Booking management (create, view, update, delete bookings)
- Protected routes for authenticated users

## Getting Started

### Prerequisites

- Node.js
- MongoDB

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd room-booking-system
   ```

2. Install server dependencies:
   ```
   cd server
   npm install
   ```

3. Install client dependencies:
   ```
   cd client
   npm install
   ```

4. Set up environment variables:
   - Create a `.env` file in both the `client` and `server` directories and add the necessary environment variables (e.g., database connection string, JWT secret).

### Running the Application

1. Start the server:
   ```
   cd server
   npm start
   ```

2. Start the client:
   ```
   cd client
   npm start
   ```

The application should now be running on `http://localhost:3000`.

## API Endpoints

- **Authentication**
  - `POST /api/auth/register` - Register a new user
  - `POST /api/auth/login` - Log in an existing user

- **Rooms**
  - `GET /api/rooms` - Get all rooms
  - `GET /api/rooms/:id` - Get room details

- **Bookings**
  - `POST /api/bookings` - Create a new booking
  - `GET /api/bookings` - Get all bookings for the authenticated user

## 🧪 API Test Report
The Postman API test report is available here:
📄 [View Test Report](./docs/api-test-report.pdf)

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License.