const express = require('express');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/database');

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cookie parser
app.use(cookieParser());

// Set view engine
app.set('view engine', 'ejs');
app.set('views', './views');

// Static files
app.use(express.static('public'));

// Set user from cookie middleware
app.use(require('./middlewares/setUser').setUserFromCookie);

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/posts', require('./routes/posts'));

// EJS Routes
app.get('/', (req, res) => {
  res.render('pages/home', { title: 'Home' });
});

app.get('/login', (req, res) => {
  if (res.locals.user) {
    return res.redirect('/dashboard');
  }
  res.render('pages/login', { title: 'Login' });
});

app.get('/register', (req, res) => {
  if (res.locals.user) {
    return res.redirect('/dashboard');
  }
  res.render('pages/register', { title: 'Register' });
});

app.get('/dashboard', (req, res) => {
  if (!res.locals.user) {
    return res.redirect('/login');
  }
  res.render('pages/dashboard', { title: 'Dashboard', user: res.locals.user });
});

app.get('/create-post', (req, res) => {
  if (!res.locals.user) {
    return res.redirect('/login');
  }
  res.render('pages/createPost', { title: 'Create Post', user: res.locals.user });
});

app.get('/edit-post/:id', (req, res) => {
  if (!res.locals.user) {
    return res.redirect('/login');
  }
  res.render('pages/editPost', { title: 'Edit Post', user: res.locals.user });
});

app.get('/post/:id', (req, res) => {
  res.render('pages/post', { title: 'Post', user: res.locals.user });
});

app.get('/profile', (req, res) => {
  if (!res.locals.user) {
    return res.redirect('/login');
  }
  res.render('pages/profile', { title: 'Profile', user: res.locals.user });
});

app.get('/logout', (req, res) => {
  res.clearCookie('token');
  res.redirect('/');
});

// Basic route for testing
app.get('/api', (req, res) => {
  res.json({ message: 'API is running...' });
});

// Error handler middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
  });
});

module.exports = app;