<div align="center">

# 🎬 Netflix Clone

### Discover movies, explore series and watch official trailers.

A full-stack Netflix-inspired streaming discovery application featuring secure authentication, dynamic movie and television data, official YouTube trailers, detailed content pages, category-based browsing, intelligent search, similar recommendations and persistent search history.

[![GitHub](https://img.shields.io/badge/GitHub-Shrushti2003-181717?style=for-the-badge&logo=github)](https://github.com/Shrushti2003)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Shrushti_Swarnakar-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/shrushti-swarnakar/)
[![LeetCode](https://img.shields.io/badge/LeetCode-Shrushti2003-FFA116?style=for-the-badge&logo=leetcode&logoColor=black)](https://leetcode.com/u/Shrushti2003/)

<br />

![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express_5-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![TMDB](https://img.shields.io/badge/TMDB_API-01B4E4?style=flat-square&logo=themoviedatabase&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-State_Management-433E38?style=flat-square)

</div>

---

## 📖 About the Project

**Netflix Clone** is a full-stack entertainment discovery platform inspired by Netflix’s interface and content-browsing experience.

The application integrates with **The Movie Database API (TMDB)** to retrieve current information about movies, television series, actors, trailers, categories and similar recommendations.

Users can create an account, securely sign in, switch between movies and television shows, explore trending content, watch official YouTube trailers, search across different content types and manage their personal search history.

> This project demonstrates full-stack development, external API integration, secure authentication, persistent user data, responsive interface design and production-oriented error handling.

### 🔗 Developer Links

- **GitHub:** [github.com/Shrushti2003](https://github.com/Shrushti2003)
- **LinkedIn:** [linkedin.com/in/shrushti-swarnakar](https://www.linkedin.com/in/shrushti-swarnakar/)
- **LeetCode:** [leetcode.com/u/Shrushti2003](https://leetcode.com/u/Shrushti2003/)

---

## ✨ Key Features

### 🔐 User Authentication

- Create a new account with username, email and password.
- Validate required registration information.
- Validate email-address format.
- Enforce a minimum password length.
- Prevent duplicate usernames and email addresses.
- Securely hash passwords with bcrypt.
- Sign in using username and password.
- Persist authentication through an HttpOnly JWT cookie.
- Check the active session when the application loads.
- Protect movie, television, search and watch endpoints.
- Securely log out and clear the authentication cookie.
- Assign a randomly selected profile avatar during registration.

### 🎞️ Movie Discovery

- Display a randomly selected trending movie.
- Browse currently playing movies.
- Explore popular movies.
- Browse top-rated movies.
- Discover upcoming releases.
- View movie posters, backdrops and descriptions.
- Open detailed movie pages.
- Discover similar movie recommendations.

### 📺 Television Discovery

- Display trending television series.
- Browse series airing today.
- Explore shows currently on the air.
- Browse popular television shows.
- View top-rated television series.
- Open detailed television pages.
- Discover related television recommendations.

### ▶️ Trailer Experience

- Retrieve available trailers from TMDB.
- Filter playable videos hosted on YouTube.
- Prioritize official trailers.
- Use regular trailers and teasers as fallbacks.
- Navigate between multiple available trailers.
- Display YouTube trailer thumbnails.
- Open trailer playback through a dedicated query state.
- Gracefully handle content without available trailers.

### 🔍 Multi-Type Search

Search separately across:

- Movies
- Television shows
- Actors and other people

The search interface includes:

- Content-type tabs.
- Query encoding for safe requests.
- Empty-query validation.
- Result-specific navigation.
- Fallback profile and poster images.
- User notifications when no results are found.

### 🕘 Search History

- Automatically save successful searches.
- Store search type, image, title and TMDB ID.
- Display personal search history.
- Distinguish movies, television shows and people.
- Remove individual history entries.
- Persist history inside the MongoDB user record.
- Display a dedicated empty state when no history exists.

### 🎨 User Experience

- Responsive Netflix-inspired interface.
- Dynamic hero banners.
- Horizontal content carousels.
- Movie and television mode switching.
- Mobile navigation menu.
- Loading indicators and skeleton screens.
- Page transitions.
- Toast notifications.
- Graceful fallback images.
- Custom 404 page.
- Responsive footer.
- Desktop and mobile-friendly layouts.

### ⚡ Performance and Reliability

- Request timeouts for frontend and TMDB requests.
- In-memory caching of trending content.
- Category-level carousel caching.
- Watch-page content caching.
- Parallel loading of details, trailers and similar content.
- AbortController support for cancelled requests.
- Fallback media-type detection.
- Image fallbacks for missing TMDB assets.
- Database-readiness health reporting.

---

## 🖼️ Application Screenshots

### Landing Page

<p align="center">
  <img src="./screenshots/landing-page.png" alt="Netflix Clone landing page" width="95%" />
</p>

### Authenticated Home

<p align="center">
  <img src="./screenshots/home.png" alt="Netflix Clone authenticated home page" width="95%" />
</p>

### Authentication

<table>
  <tr>
    <td align="center"><strong>Login</strong></td>
    <td align="center"><strong>Sign Up</strong></td>
  </tr>
  <tr>
    <td width="50%">
      <img src="./screenshots/Login.png" alt="Netflix Clone login page" />
    </td>
    <td width="50%">
      <img src="./screenshots/sign-up.png" alt="Netflix Clone sign-up page" />
    </td>
  </tr>
</table>

### Movie Details and Trailers

<p align="center">
  <img src="./screenshots/movies-detail.png" alt="Netflix Clone movie-details and trailer page" width="95%" />
</p>

### Television Series

<p align="center">
  <img src="./screenshots/series.png" alt="Netflix Clone television-series browsing" width="95%" />
</p>

### People Search

<p align="center">
  <img src="./screenshots/Person.png" alt="Netflix Clone people search results" width="95%" />
</p>

---

## 🛠️ Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| **React 19** | Component-based user interface |
| **Vite 8** | Fast development and production builds |
| **React Router 7** | Client-side navigation and protected pages |
| **Tailwind CSS** | Responsive utility-first styling |
| **Zustand** | Authentication and content-type state management |
| **Axios** | API communication |
| **React Hot Toast** | Success and error notifications |
| **Lucide React** | Navigation and interface icons |
| **CSS** | Custom animations, transitions and layouts |

### Backend

| Technology | Purpose |
|---|---|
| **Node.js** | Server runtime |
| **Express 5** | REST API framework |
| **MongoDB** | User and search-history persistence |
| **Mongoose** | MongoDB schema and query management |
| **JSON Web Tokens** | User-session authentication |
| **bcrypt.js** | Secure password hashing |
| **Cookie Parser** | Authentication-cookie handling |
| **Axios** | Server-side TMDB requests |
| **dotenv** | Environment configuration |

### External Service

| Service | Purpose |
|---|---|
| **TMDB API** | Movies, series, people, trailers, images and recommendations |
| **YouTube** | Playback source for available official trailers |
| **TMDB Image CDN** | Posters, backdrops and profile images |

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    U[Application User] --> F[React Frontend]
    F --> A[Express REST API]
    A --> J[JWT Authentication]
    A --> M[(MongoDB)]
    A --> T[TMDB API]
    T --> Y[YouTube Trailers]
    T --> I[TMDB Images]
```

### Application Flow

1. A visitor opens the React application.
2. The frontend checks for an existing authenticated session.
3. New users can register, while existing users can sign in.
4. The backend creates a signed JWT and stores it in an HttpOnly cookie.
5. Protected requests pass through authentication middleware.
6. The backend retrieves entertainment data from TMDB.
7. MongoDB stores user information and search history.
8. The frontend displays movies, shows, trailers and recommendations.
9. Search activity is saved under the authenticated user.

---

## 🔐 Authentication Flow

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant API
    participant Database

    User->>Frontend: Submit credentials
    Frontend->>API: Register or login request
    API->>Database: Validate or create user
    Database-->>API: User record
    API-->>Frontend: HttpOnly JWT cookie
    Frontend->>API: Protected content request
    API-->>Frontend: Authorized response
```

### Cookie Behaviour

The authentication cookie is named:

```text
jwt-netflix
```

It is configured with:

- `httpOnly: true`
- `sameSite: strict`
- `secure: true` outside development
- A signed JWT containing the user identifier

---

## 📁 Project Structure

```text
netflix-clone/
├── backend/
│   ├── config/
│   │   ├── db.js                   # MongoDB connection
│   │   └── envVars.js              # Environment configuration
│   ├── controllers/
│   │   ├── auth.controller.js      # Registration and authentication
│   │   ├── movie.controller.js     # Movie data and trailers
│   │   ├── search.controller.js    # Search and history
│   │   └── tv.controller.js        # Television data and trailers
│   ├── middleware/
│   │   └── protectRoute.js         # JWT route protection
│   ├── models/
│   │   └── user.model.js           # User and search-history schema
│   ├── routes/
│   │   ├── auth.route.js
│   │   ├── movie.route.js
│   │   ├── search.route.js
│   │   └── tv.route.js
│   ├── services/
│   │   └── tmdb.service.js         # TMDB API client
│   ├── utils/
│   │   └── generateToken.js        # JWT cookie generation
│   └── server.js                   # Express server
│
├── frontend/
│   ├── public/                      # Images, videos and branding assets
│   ├── src/
│   │   ├── components/
│   │   │   ├── skeletons/
│   │   │   ├── Footer.jsx
│   │   │   ├── MovieSlider.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── PageTransition.jsx
│   │   │   └── PasswordInput.jsx
│   │   ├── hooks/
│   │   │   └── useGetTrendingContent.jsx
│   │   ├── pages/
│   │   │   ├── home/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── SearchHistoryPage.jsx
│   │   │   ├── SearchPage.jsx
│   │   │   ├── SignUpPage.jsx
│   │   │   └── WatchPage.jsx
│   │   ├── store/
│   │   │   ├── authUser.js
│   │   │   └── content.js
│   │   ├── utils/
│   │   │   ├── constants.js
│   │   │   ├── dateFunction.js
│   │   │   └── media.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── screenshots/                     # Application screenshots
├── .env.example
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Install or configure:

- [Node.js](https://nodejs.org/)
- [npm](https://www.npmjs.com/)
- [Git](https://git-scm.com/)
- [MongoDB](https://www.mongodb.com/) locally or through MongoDB Atlas
- [TMDB API access token](https://developer.themoviedb.org/docs/getting-started)

### 1. Clone the Repository

```bash
git clone https://github.com/Shrushti2003/netflix-clone.git
cd netflix-clone
```

### 2. Install Backend Dependencies

```bash
npm install
```

### 3. Install Frontend Dependencies

```bash
npm --prefix frontend install
```

### 4. Create the Environment File

#### Git Bash, macOS or Linux

```bash
cp .env.example .env
```

#### Windows Command Prompt

```cmd
copy .env.example .env
```

### 5. Configure Environment Variables

Open `.env` and add:

```env
MONGO_URI=mongodb://127.0.0.1:27017/netflixclone
PORT=5000
JWT_SECRET=replace-with-a-long-random-production-secret
NODE_ENV=development
TMDB_API_KEY=replace-with-your-tmdb-bearer-token
DNS_SERVERS=8.8.8.8,1.1.1.1
```

### Environment Variable Reference

| Variable | Required | Description |
|---|---|---|
| `MONGO_URI` | Yes | MongoDB connection string |
| `PORT` | Yes | Express server port |
| `JWT_SECRET` | Yes | Secret used to sign authentication tokens |
| `NODE_ENV` | Yes | Application environment |
| `TMDB_API_KEY` | Yes | TMDB bearer access token |
| `DNS_SERVERS` | Optional | Custom DNS servers for TMDB connectivity |

> Use a TMDB API read-access bearer token for `TMDB_API_KEY`, as expected by the project’s TMDB service.

### 6. Start the Backend

```bash
npm run dev
```

### 7. Start the Frontend

Open another terminal:

```bash
npm --prefix frontend run dev
```

### 8. Open the Application

| Service | Local URL |
|---|---|
| Frontend | [http://localhost:5173](http://localhost:5173) |
| Backend | [http://localhost:5000](http://localhost:5000) |
| Health Check | [http://localhost:5000/api/health](http://localhost:5000/api/health) |

---

## 📜 Available Scripts

### Root Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the backend with Nodemon |
| `npm start` | Starts the backend with Node.js |
| `npm run build` | Installs dependencies and builds the frontend |

### Frontend Scripts

| Command | Description |
|---|---|
| `npm --prefix frontend run dev` | Starts the Vite development server |
| `npm --prefix frontend run build` | Creates a production frontend build |
| `npm --prefix frontend run lint` | Runs ESLint |
| `npm --prefix frontend run preview` | Previews the production build locally |

---

## 🔌 API Reference

The main API prefix is:

```text
/api/v1
```

### Health

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/health` | Public | Reports API and MongoDB status |

### Authentication

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/v1/auth/signup` | Public | Creates a user account |
| `POST` | `/api/v1/auth/login` | Public | Authenticates a user |
| `POST` | `/api/v1/auth/logout` | Public | Clears the JWT cookie |
| `GET` | `/api/v1/auth/authCheck` | Session | Returns the authenticated user or `null` |

### Movies

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/v1/movie/trending` | Protected | Returns a trending movie |
| `GET` | `/api/v1/movie/:id/trailers` | Protected | Returns playable trailers |
| `GET` | `/api/v1/movie/:id/details` | Protected | Returns movie details |
| `GET` | `/api/v1/movie/:id/similar` | Protected | Returns similar movies |
| `GET` | `/api/v1/movie/:category` | Protected | Returns movies by category |

Supported movie categories:

```text
now_playing
top_rated
popular
upcoming
```

### Television

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/v1/tv/trending` | Protected | Returns a trending series |
| `GET` | `/api/v1/tv/:id/trailers` | Protected | Returns playable trailers |
| `GET` | `/api/v1/tv/:id/details` | Protected | Returns television details |
| `GET` | `/api/v1/tv/:id/similar` | Protected | Returns similar series |
| `GET` | `/api/v1/tv/:category` | Protected | Returns series by category |

Supported television categories:

```text
airing_today
on_the_air
popular
top_rated
```

### Search

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/v1/search/movie/:query` | Protected | Searches movies |
| `GET` | `/api/v1/search/tv/:query` | Protected | Searches television shows |
| `GET` | `/api/v1/search/person/:query` | Protected | Searches people |
| `GET` | `/api/v1/search/history` | Protected | Returns user search history |
| `DELETE` | `/api/v1/search/history/:id` | Protected | Removes a history entry |

---

## 🛡️ Security Practices

The project currently includes:

- Password hashing using bcrypt and generated salts.
- Email-format validation during registration.
- Minimum password-length validation.
- Duplicate email and username checks.
- Signed JWT authentication.
- HttpOnly authentication cookies.
- Secure cookies outside development.
- Strict SameSite cookie policy.
- Protected movie, television and search routes.
- Password fields excluded from authenticated responses.
- Generic invalid-credential messages.
- Environment-based API and database credentials.
- TMDB requests executed through the backend.
- Database-availability checks during authentication.

### Production Security Improvements

Before using the application in a public production environment, consider adding:

- Helmet security headers.
- Request rate limiting.
- Explicit CORS configuration.
- Zod or Joi validation for API bodies.
- Authentication attempt throttling.
- Refresh-token rotation.
- Password-reset functionality.
- Email verification.
- Structured production logging.
- Automated dependency-security scanning.

---

## ⚡ Performance Optimizations

The frontend includes several deliberate performance improvements:

- Trending content is cached by media type.
- Category responses are cached by content type and category.
- Watch-page details are cached by media ID.
- Details, similar content and trailers load concurrently.
- Cancelled page requests use `AbortController`.
- Axios applies a global request timeout.
- TMDB requests use a backend timeout.
- Trailer failures do not prevent content details from loading.
- Missing images use local fallback assets.
- Skeleton loaders reduce layout disruption.

---

## 🚧 Challenges Faced and Solutions

### 1. Protecting Authentication State

**Challenge:** The application must restore a user’s session after refreshing without exposing the authentication token to frontend JavaScript.

**Solution:** The backend stores the signed JWT in an HttpOnly cookie, while the frontend checks the current session through the authentication endpoint.

### 2. Integrating a Large External API

**Challenge:** TMDB uses separate endpoints for movies, television shows, people, videos, details and recommendations.

**Solution:** The backend separates movie, television and search logic into controllers and exposes a consistent internal REST API to the frontend.

### 3. Handling Missing Trailers

**Challenge:** Some titles do not have an official English trailer.

**Solution:** Trailer results are ranked by type and official status. The backend retries without the language restriction and safely returns an empty collection if no playable video exists.

### 4. Differentiating Movies and Television Shows

**Challenge:** Movies and series use different fields, endpoints and route types.

**Solution:** The frontend maintains the active content type in Zustand, uses type-aware URLs and can try a fallback media type when opening older or ambiguous links.

### 5. Preventing Unnecessary Network Requests

**Challenge:** Navigating between categories and content pages could repeatedly request the same TMDB data.

**Solution:** Trending, slider and watch-page responses are cached in memory, while related watch-page requests are loaded concurrently.

### 6. Building Persistent Search History

**Challenge:** Search history must remain associated with the correct authenticated user.

**Solution:** Successful search results are added to the MongoDB user document and retrieved through protected endpoints.

### 7. Handling External Image Failures

**Challenge:** TMDB records may have missing poster, backdrop or profile images.

**Solution:** Reusable media utilities generate image URLs and switch to local fallback assets when an image cannot load.

### 8. Managing Database Unavailability

**Challenge:** Authentication requests could fail confusingly when MongoDB is not running.

**Solution:** The backend tracks database readiness, reports it through the health endpoint and returns a clear service-unavailable message during authentication.

---

## 🎓 Key Learnings

Building this project strengthened my understanding of:

- Developing a full-stack MERN application.
- Structuring Express routes, controllers, middleware, models and services.
- Integrating and normalizing data from the TMDB API.
- Building secure cookie-based JWT authentication.
- Hashing and validating passwords with bcrypt.
- Protecting frontend pages and backend endpoints.
- Managing global frontend state with Zustand.
- Building dynamic React Router pages.
- Handling movies and television shows through shared components.
- Embedding and navigating official YouTube trailers.
- Implementing persistent user-specific search history.
- Loading independent API requests concurrently.
- Caching repeated frontend requests.
- Handling request cancellation.
- Designing responsive horizontal content sliders.
- Creating useful loading, empty and error states.
- Managing environment variables and private API credentials.

---

## 🔮 Future Improvements

Potential future enhancements include:

- [ ] Deploy the application publicly.
- [ ] Add email verification.
- [ ] Add forgot-password and reset-password flows.
- [ ] Add user profile management.
- [ ] Add personal favourites and watchlists.
- [ ] Add “Continue Watching” progress.
- [ ] Add content ratings and user reviews.
- [ ] Add genre-based filters.
- [ ] Add advanced search suggestions.
- [ ] Add pagination and infinite scrolling.
- [ ] Add multi-profile account support.
- [ ] Add subtitle and language preferences.
- [ ] Add accessible keyboard controls for carousels.
- [ ] Add Helmet, CORS and API rate limiting.
- [ ] Add backend request-validation schemas.
- [ ] Add automated unit and integration tests.
- [ ] Add Playwright end-to-end tests.
- [ ] Add GitHub Actions for lint and build verification.
- [ ] Add production monitoring and structured logs.
- [ ] Add Docker support.

---

## ❓ Frequently Asked Questions

<details>
<summary><strong>Is this project deployed?</strong></summary>

No. The project currently requires local setup and has no public live-demo URL.

</details>

<details>
<summary><strong>Does this application stream complete Netflix movies?</strong></summary>

No. The application is a content-discovery project. It displays TMDB metadata and plays available promotional trailers hosted on YouTube.

</details>

<details>
<summary><strong>Where does the movie and television data come from?</strong></summary>

Movies, television shows, people, posters, details and video metadata come from The Movie Database API.

</details>

<details>
<summary><strong>Is authentication required?</strong></summary>

Visitors can view the introductory landing experience. Movie browsing, television browsing, search, history and watch pages require an authenticated account.

</details>

<details>
<summary><strong>How are passwords stored?</strong></summary>

Passwords are salted and hashed using bcrypt before they are saved in MongoDB.

</details>

<details>
<summary><strong>How are sessions maintained?</strong></summary>

The backend creates a signed JWT containing the user ID and stores it in an HttpOnly cookie named `jwt-netflix`.

</details>

<details>
<summary><strong>Why are some trailers unavailable?</strong></summary>

Trailer availability depends on the videos supplied by TMDB. If no playable YouTube trailer exists, the application displays the content information without trailer playback.

</details>

<details>
<summary><strong>Does this project have any relationship with Netflix?</strong></summary>

No. This is an independent educational portfolio project inspired by Netflix’s interface. It is not affiliated with, endorsed by or sponsored by Netflix.

</details>

---

## 🤝 Contributing

Contributions and improvement suggestions are welcome.

1. Fork the repository.
2. Create a feature branch:

```bash
git checkout -b feature/your-feature-name
```

3. Make and test your changes.
4. Commit the changes:

```bash
git commit -m "Add: description of your feature"
```

5. Push the branch:

```bash
git push origin feature/your-feature-name
```

6. Open a pull request explaining your changes.

---

## ⚖️ Disclaimer

This project is created solely for educational and portfolio purposes.

- It is not affiliated with Netflix.
- Netflix and its branding are trademarks of their respective owners.
- Movie and television metadata is provided by TMDB.
- Trailer playback depends on publicly available YouTube videos.
- This application does not provide or distribute copyrighted movies or television episodes.

This product uses the TMDB API but is not endorsed or certified by TMDB.

---

## 👩‍💻 Developer

<div align="center">

### Shrushti Swarnakar

Full-stack developer focused on creating responsive, reliable and user-oriented web applications.

[![GitHub](https://img.shields.io/badge/GitHub-Shrushti2003-181717?style=for-the-badge&logo=github)](https://github.com/Shrushti2003)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/shrushti-swarnakar/)
[![LeetCode](https://img.shields.io/badge/LeetCode-Shrushti2003-FFA116?style=for-the-badge&logo=leetcode&logoColor=black)](https://leetcode.com/u/Shrushti2003/)

</div>

---

## ⭐ Support

If you found this project useful or interesting:

- Give the repository a **star**.
- Share it with other developers.
- Submit suggestions through GitHub issues.
- Connect with the developer on LinkedIn.

<div align="center">

### Built to explore full-stack development, entertainment APIs and modern React experiences.

</div>
