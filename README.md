# DevConnect Blog Platform

A fullstack developer blog platform built with Node.js, Express, MongoDB, and EJS.

## Features

### Backend (REST API)
- **Authentication**: JWT-based user authentication with bcrypt password hashing
- **User Management**: Register, login, profile management
- **Blog System**: Create, read, update, delete posts
- **Social Features**: Like posts, comment system
- **Pagination**: Efficient post loading with pagination
- **Authorization**: Users can only edit/delete their own posts

### Frontend (Server-Side Rendering)
- **EJS Templates**: Server-side rendered pages
- **Responsive Design**: Bootstrap-based UI
- **Authentication Pages**: Login and registration forms
- **Dashboard**: View all posts with pagination
- **Post Management**: Create and view individual posts
- **Profile Management**: Update user profile
- **Comments**: Add comments to posts

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Frontend**: EJS templating engine, Bootstrap 5
- **Development**: nodemon for auto-restart

## Project Structure

```
project/
│
├── models/           # MongoDB schemas
│   ├── User.js      # User model
│   └── Post.js      # Post model
│
├── routes/           # API route handlers
│   ├── auth.js      # Authentication routes
│   ├── users.js     # User management routes
│   └── posts.js     # Post CRUD routes
│
├── controllers/      # Business logic
│   ├── authController.js
│   ├── userController.js
│   └── postController.js
│
├── middlewares/      # Custom middleware
│   ├── auth.js      # JWT authentication
│   └── setUser.js   # Set user from cookie
│
├── views/            # EJS templates
│   ├── pages/       # Page templates
│   └── partials/    # Reusable components
│
├── config/           # Configuration files
│   └── database.js  # MongoDB connection
│
├── public/           # Static assets
├── utils/            # Utility functions
├── app.js           # Express app setup
├── server.js        # Server entry point
└── package.json     # Dependencies and scripts
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pdevconnect
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/blogdb
   JWT_SECRET=your_super_secret_jwt_key_here
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system.

5. **Run the application**
   ```bash
   # Development mode (with nodemon)
   npm run dev

   # Production mode
   npm start
   ```

6. **Access the application**
   Open your browser and go to `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile

### Posts
- `GET /api/posts` - Get all posts (with pagination)
- `GET /api/posts/:id` - Get single post
- `POST /api/posts` - Create new post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post
- `PUT /api/posts/:id/like` - Like/unlike post
- `POST /api/posts/:id/comments` - Add comment to post

## Frontend Pages

- `/` - Home page
- `/login` - Login page
- `/register` - Registration page
- `/dashboard` - User dashboard with posts
- `/create-post` - Create new post
- `/post/:id` - View individual post
- `/profile` - User profile management
- `/logout` - Logout user

## Development Notes

### Authentication Flow
1. User registers/logs in via API
2. JWT token stored in HTTP-only cookie
3. Middleware verifies token on protected routes
4. User data available in `res.locals.user`

### Security Features
- Password hashing with bcrypt
- JWT token expiration (30 days)
- Input validation and sanitization
- Authorization checks for post ownership

### Database Design
- **Users**: name, email, password, bio, timestamps
- **Posts**: title, content, author (reference), likes, comments, timestamps
- Text search index on posts for future search functionality

## Future Enhancements

- [ ] Search functionality for posts
- [ ] User avatars/profile pictures
- [ ] Email notifications
- [ ] Post categories/tags
- [ ] Admin panel
- [ ] API rate limiting
- [ ] File uploads for images
- [ ] Social media sharing

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.