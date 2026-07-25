# 🔗 Short URL

A URL Shortener web application built as part of my MERN Stack learning journey. This project helped me understand backend development concepts such as Express.js routing, MongoDB integration, JWT authentication, cookie-based authentication, MVC architecture, and server-side rendering with EJS.

> **Status:** Completed as a backend learning project 🚀

---

## 📌 Project Overview

The application allows authenticated users to generate shortened URLs for long links. When a shortened URL is accessed, the application redirects the user to the original URL while recording the visit history for analytics.

This project was built to strengthen my understanding of backend development before moving on to full MERN Stack applications.

---

## ✨ Features

- 👤 User Signup
- 🔐 User Login with JWT Authentication
- 🍪 Cookie-based Authentication
- 🔗 Generate Short URLs
- ↪️ Redirect to Original URLs
- 📊 URL Visit Analytics
- 🗂️ MVC Project Structure
- 💾 MongoDB Database Integration
- 🎨 Server-side Rendering using EJS

---

## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Frontend
- EJS

### Authentication
- JSON Web Token (JWT)
- Cookie Parser

### Other Packages
- shortid
- Nodemon

---

## 📂 Project Structure

```
Short-URL/
│
├── controllers/
├── middlewares/
├── models/
├── routes/
├── service/
├── views/
│
├── DBconnection.js
├── index.js
├── package.json
└── .gitignore
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/bangalorejainmujeeb/SHORT-URL.git
```

### 2. Navigate into the project

```bash
cd SHORT-URL
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start MongoDB

Make sure MongoDB is running locally.

Default database used:

```
mongodb://localhost:27017/short-url
```

### 5. Start the application

```bash
npm start
```

The application runs on:

```
http://localhost:8001
```

---

## 🚀 How It Works

1. Create an account.
2. Log in to the application.
3. Enter a long URL.
4. The application generates a unique short URL.
5. Open the generated short URL.
6. The application redirects to the original URL.
7. Every visit is recorded for analytics.

---

## 📊 Analytics

Each shortened URL stores:

- Total number of visits
- Timestamp of every visit

---

## 📚 What I Learned

Through this project, I gained practical experience with:

- Express.js Routing
- MVC Architecture
- RESTful APIs
- MongoDB & Mongoose
- JWT Authentication
- Cookie-based Authentication
- Middleware
- Server-side Rendering using EJS
- Git & GitHub
- Backend Project Structure

---

## 🔮 Future Improvements

- Password hashing using bcrypt
- URL expiration
- QR Code generation
- Custom short URLs
- User dashboard
- Search & Filter URLs
- Delete/Edit URLs
- Responsive UI
- Deployment on Render or Railway
- Docker support

---

## 👨‍💻 Author

**Mujeeb**

GitHub: https://github.com/bangalorejainmujeeb

---

## ⭐ Support

If you found this project useful or interesting, consider giving it a ⭐ on GitHub.
