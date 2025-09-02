# Incredible India - Backend API

A comprehensive Node.js/Express backend API for the Incredible India Travel & Tourism Portal. Built with modern JavaScript, MongoDB, and JWT authentication.

## 🚀 Features

### Core Functionality
- **User Authentication & Authorization**: JWT-based authentication with role-based access control
- **Destination Management**: CRUD operations for travel destinations with rich metadata
- **Package Management**: Tour packages with pricing, availability, and booking management
- **Booking System**: Complete booking lifecycle with payment integration
- **Review System**: User reviews and ratings for destinations and packages
- **Email Service**: Transactional emails for bookings, confirmations, and notifications
- **File Upload**: Image upload for destinations, packages, and user avatars
- **Newsletter System**: Email newsletter subscription and management
- **Contact Management**: Contact form handling and inquiry management

### Technical Features
- **RESTful API**: Clean, consistent API design
- **Input Validation**: Comprehensive request validation using express-validator
- **Error Handling**: Centralized error handling with custom error responses
- **Rate Limiting**: API rate limiting for security
- **Security**: Helmet.js for security headers, CORS configuration
- **Database**: MongoDB with Mongoose ODM
- **Email**: Nodemailer for transactional emails
- **File Upload**: Multer for file handling
- **Logging**: Morgan for HTTP request logging

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn package manager

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd incredible-india-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   ```bash
   cp config.env.example config.env
   ```
   
   Update the `config.env` file with your configuration:
   ```env
   # Server Configuration
   PORT=5000
   NODE_ENV=development
   
   # Database Configuration
   MONGODB_URI=mongodb://localhost:27017/incredible_india
   
   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_here
   JWT_EXPIRE=7d
   
   # Email Configuration
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   EMAIL_FROM=noreply@incredibleindia.com
   ```

4. **Start the server**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## 📁 Project Structure

```
backend/
├── models/                 # Database models
│   ├── User.js
│   ├── Destination.js
│   ├── Package.js
│   ├── Booking.js
│   └── Review.js
├── routes/                 # API routes
│   ├── auth.js
│   ├── users.js
│   ├── destinations.js
│   ├── packages.js
│   ├── bookings.js
│   ├── reviews.js
│   ├── newsletter.js
│   └── contact.js
├── middleware/             # Custom middleware
│   ├── auth.js
│   └── errorHandler.js
├── utils/                  # Utility functions
│   ├── errorResponse.js
│   └── emailService.js
├── uploads/                # File uploads
├── templates/              # Email templates
├── server.js               # Main server file
├── package.json
└── config.env
```

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

### User Roles
- **user**: Regular user with booking capabilities
- **admin**: Full access to all features
- **guide**: Tour guide with limited access

## 📚 API Endpoints

### Authentication Routes

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123",
  "phone": "+91 98765 43210"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "Password123"
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>
```

#### Update Profile
```http
PUT /api/auth/update-profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Doe Updated",
  "phone": "+91 98765 43211"
}
```

#### Change Password
```http
PUT /api/auth/change-password
Authorization: Bearer <token>
Content-Type: application/json

{
  "currentPassword": "Password123",
  "newPassword": "NewPassword123"
}
```

#### Forgot Password
```http
POST /api/auth/forgot-password
Content-Type: application/json

{
  "email": "john@example.com"
}
```

#### Reset Password
```http
PUT /api/auth/reset-password/:resetToken
Content-Type: application/json

{
  "password": "NewPassword123"
}
```

### Destination Routes

#### Get All Destinations
```http
GET /api/destinations?page=1&limit=10&category=heritage&search=taj
```

#### Get Single Destination
```http
GET /api/destinations/:slug
```

#### Get Popular Destinations
```http
GET /api/destinations/popular?limit=5
```

#### Get Destinations by Category
```http
GET /api/destinations/category/:category?limit=20
```

#### Search Destinations
```http
GET /api/destinations/search?q=taj mahal&limit=10
```

### Package Routes

#### Get All Packages
```http
GET /api/packages?page=1&limit=10&category=cultural&minPrice=10000&maxPrice=50000
```

#### Get Single Package
```http
GET /api/packages/:slug
```

#### Get Popular Packages
```http
GET /api/packages/popular?limit=5
```

#### Get Packages by Category
```http
GET /api/packages/category/:category?limit=20
```

#### Search Packages
```http
GET /api/packages/search?q=golden triangle&limit=10
```

### Booking Routes

#### Create Booking
```http
POST /api/bookings
Authorization: Bearer <token>
Content-Type: application/json

{
  "package": "package-id",
  "participants": [
    {
      "name": "John Doe",
      "age": 30,
      "gender": "male",
      "passportNumber": "A12345678"
    }
  ],
  "travelDates": {
    "startDate": "2024-03-15",
    "endDate": "2024-03-20"
  },
  "payment": {
    "method": "credit_card"
  },
  "specialRequests": "Vegetarian meals preferred"
}
```

#### Get User Bookings
```http
GET /api/bookings
Authorization: Bearer <token>
```

#### Get Single Booking
```http
GET /api/bookings/:id
Authorization: Bearer <token>
```

#### Cancel Booking
```http
PUT /api/bookings/:id/cancel
Authorization: Bearer <token>
Content-Type: application/json

{
  "reason": "Change of plans"
}
```

### Review Routes

#### Create Review
```http
POST /api/reviews
Authorization: Bearer <token>
Content-Type: application/json

{
  "destination": "destination-id",
  "package": "package-id",
  "rating": 5,
  "title": "Amazing Experience",
  "comment": "Had a wonderful time exploring the destination..."
}
```

#### Get Reviews
```http
GET /api/reviews?destination=destination-id&rating=5&page=1&limit=10
```

### Newsletter Routes

#### Subscribe to Newsletter
```http
POST /api/newsletter/subscribe
Content-Type: application/json

{
  "email": "john@example.com",
  "name": "John Doe"
}
```

#### Unsubscribe from Newsletter
```http
POST /api/newsletter/unsubscribe
Content-Type: application/json

{
  "email": "john@example.com"
}
```

### Contact Routes

#### Submit Contact Form
```http
POST /api/contact
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+91 98765 43210",
  "subject": "General Inquiry",
  "message": "I would like to know more about your packages..."
}
```

## 🔧 Database Models

### User Model
- Basic info (name, email, password)
- Profile details (phone, avatar, address)
- Preferences (favorite destinations, travel style)
- Loyalty system (points, membership level)
- Authentication (verification, password reset)

### Destination Model
- Basic info (name, description, location)
- Media (images, highlights)
- Details (attractions, weather, how to reach)
- Pricing (budget, mid-range, luxury)
- Statistics (views, bookings, ratings)

### Package Model
- Basic info (name, description, category)
- Destinations (array of destination references)
- Itinerary (day-wise activities)
- Pricing (base price, discounts, inclusions)
- Availability (dates, group size, booking limits)

### Booking Model
- User and package references
- Participant details
- Travel dates and pricing
- Payment information
- Status tracking
- Communication history

## 📧 Email Service

The API includes a comprehensive email service for:

- Welcome emails
- Booking confirmations
- Password reset emails
- Newsletter subscriptions
- Travel reminders
- Cancellation confirmations
- Itinerary updates
- Payment confirmations
- Guide assignments
- Loyalty points updates
- Special offers

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt for password security
- **Input Validation**: Comprehensive request validation
- **Rate Limiting**: API rate limiting for abuse prevention
- **CORS Configuration**: Cross-origin resource sharing setup
- **Security Headers**: Helmet.js for security headers
- **File Upload Security**: Secure file upload handling

## 🚀 Deployment

### Environment Variables
Ensure all required environment variables are set in production:

```env
NODE_ENV=production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/incredible_india
JWT_SECRET=your_production_jwt_secret
EMAIL_HOST=smtp.gmail.com
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

### PM2 Deployment
```bash
# Install PM2
npm install -g pm2

# Start the application
pm2 start server.js --name "incredible-india-api"

# Monitor the application
pm2 monit

# View logs
pm2 logs incredible-india-api
```

### Docker Deployment
```dockerfile
FROM node:16-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 5000

CMD ["npm", "start"]
```

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

## 📊 API Documentation

### Response Format
All API responses follow a consistent format:

```json
{
  "status": "success|error",
  "message": "Response message",
  "data": {
    // Response data
  },
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "pages": 10
  }
}
```

### Error Response Format
```json
{
  "status": "error",
  "message": "Error description",
  "errors": [
    {
      "field": "email",
      "message": "Please provide a valid email"
    }
  ]
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

**Built with ❤️ for Incredible India Travel & Tourism Portal**
