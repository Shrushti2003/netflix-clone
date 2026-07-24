# 🎬 Netflix Clone

<p align="center">
  <img src="./screenshots/home.png" alt="Netflix Clone Banner" width="100%">
</p>

<h3 align="center">
A Full-Stack Netflix-inspired Streaming Platform built with the MERN Stack & TMDB API.
</h3>

<p align="center">
A modern Netflix clone featuring secure authentication, trending movies, TV series, detailed movie information, search functionality, responsive design, and seamless user experience.
</p>

---

# 📖 About the Project

This project is a full-stack Netflix-inspired web application that recreates the core experience of one of the world's most popular streaming platforms.

Users can securely register and log in, browse trending and popular movies, explore TV series, search for content, and view detailed information about movies and actors. The application consumes real-time data from the TMDB API while maintaining its own authentication system using JWT and MongoDB.

The goal of this project was to gain practical experience building scalable MERN applications, integrating third-party APIs, and designing responsive, production-like user interfaces.

---

# ✨ Features

- 🔐 Secure User Authentication (JWT)
- 👤 User Registration & Login
- 🎬 Browse Trending Movies
- 📺 Browse TV Series
- 🔥 Popular & Top Rated Categories
- 🔍 Movie Search
- 🎭 Cast & Person Details
- 🎥 Detailed Movie Information
- ⚡ Fast API Integration
- 📱 Fully Responsive Design
- 💾 MongoDB Database
- 🚀 RESTful Backend APIs

---

# 🛠 Tech Stack

## Frontend

- React.js
- Vite
- CSS3
- Axios
- React Router DOM

## Backend

- Node.js
- Express.js

## Database

- MongoDB

## Authentication

- JWT (JSON Web Token)
- bcrypt.js

## API

- TMDB (The Movie Database API)

---

# 📷 Application Screenshots

---

## 🏠 Home Page

![Home](./screenshots/home.png)

Browse trending movies with a clean Netflix-inspired interface.

---

## 🎬 Landing Page

![Landing Page](./screenshots/landing-page.png)

Modern landing page introducing the platform and encouraging users to sign in or register.

---

## 🔐 Login

![Login](./screenshots/Login.png)

Secure authentication using JWT.

---

## 📝 Sign Up

![Signup](./screenshots/sign-up.png)

Create a new account to access the platform.

---

## 🎥 Movie Details

![Movie Details](./screenshots/movies-detail.png)

View movie overview, rating, genres, release date, runtime, trailers, and more.

---

## 👤 Cast Details

![Person](./screenshots/Person.png)

Explore detailed information about actors and actresses.

---

## 📺 TV Series

![Series](./screenshots/series.png)

Browse popular TV series with detailed information.

---

# 📂 Project Structure

```text
Netflix-Clone
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── services
│   └── server.js
│
├── frontend
│   ├── public
│   ├── src
│   │   ├── assets
│   │   ├── components
│   │   ├── pages
│   │   ├── hooks
│   │   └── utils
│   └── package.json
│
├── screenshots
│
└── README.md
```

---

# ⚙ Installation

Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/netflix-clone.git
```

Navigate into the project

```bash
cd netflix-clone
```

Install backend dependencies

```bash
cd backend
npm install
```

Install frontend dependencies

```bash
cd ../frontend
npm install
```

---

# ▶ Running the Project

### Backend

```bash
cd backend
npm run dev
```

### Frontend

```bash
cd frontend
npm run dev
```

---

# 🔑 Environment Variables

Create a `.env` file inside the backend directory.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

TMDB_API_KEY=your_tmdb_api_key

NODE_ENV=development
```

---

# 🌐 API Endpoints

### Authentication

```
POST /api/auth/register

POST /api/auth/login
```

### Movies

```
GET /api/movie/trending

GET /api/movie/popular

GET /api/movie/upcoming

GET /api/movie/:id
```

### Search

```
GET /api/search
```

---

# 🚧 Challenges Faced

- Implementing secure JWT authentication
- Integrating the TMDB API efficiently
- Designing reusable React components
- Handling asynchronous API requests
- Building scalable backend APIs
- Creating a responsive Netflix-inspired interface
- Managing application state effectively

---

# 📚 Key Learnings

- Building Full-Stack MERN applications
- REST API development with Express.js
- MongoDB database integration
- JWT authentication and authorization
- React component architecture
- API integration
- Error handling
- Responsive web development
- Clean project structure
- Frontend & Backend communication

---

# 🚀 Future Improvements

- Movie Watchlist
- Favorites
- Personalized Recommendations
- Dark / Light Theme
- User Profiles
- Video Streaming
- Infinite Scrolling
- Advanced Search Filters
- Social Login (Google/GitHub)

---

# 👩‍💻 Author

**Shrushti Swarnakar**

🌐 **Portfolio**  
https://YOUR-PORTFOLIO-LINK

💼 **LinkedIn**  
https://www.linkedin.com/in/shrushti-swarnakar/

💻 **GitHub**  
https://github.com/Shrushti2003

🧩 **LeetCode**  
https://leetcode.com/u/Shrushti2003/

---

# ⭐ Support

If you found this project useful or interesting, consider giving it a ⭐ on GitHub. It helps others discover the project and supports my work.
