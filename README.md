# 🎮 GamePulse – Gaming Analytics Dashboard

A full-stack gaming analytics dashboard built using **React, Python FastAPI, and PostgreSQL** to explore, analyze, and visualize insights from Steam Store Games data.

GamePulse transforms raw gaming data into meaningful visual insights through interactive charts, analytics cards, and game listings.

---

## 🚀 Project Overview

GamePulse analyzes the Steam Store Games dataset and provides insights into:

- Total games available in the dataset.
- Game distribution across genres.
- Positive and negative player ratings.
- Top-rated games based on positive rating percentage.
- Game release trends by year.
- Game availability across different platforms.
- Individual game information and details.

The application uses a React frontend, FastAPI backend, and PostgreSQL database.

---

## 🛠️ Technical Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript |
| Build Tool | Vite |
| UI & Styling | CSS, Lucide React |
| Data Visualization | Recharts |
| Backend | Python, FastAPI |
| API | REST API |
| Database | PostgreSQL |
| Database Connectivity | Psycopg2 |
| Dataset | Kaggle – Steam Store Games |
| Version Control | Git, GitHub |

---

## 🏗️ System Architecture

```text
             USER
               |
               v
       REACT FRONTEND
          (Vite)
               |
               | HTTP REST API
               v
       PYTHON FASTAPI
          BACKEND
               |
               | SQL Queries
               v
          POSTGRESQL
           DATABASE
               |
               v
       STEAM GAMES DATA
```

---

## ✨ Features

### 1. Overview Dashboard
- Total games count.
- API connection status.
- Quick access to analytics sections.

### 2. Game Library
- Browse Steam games.
- View game details.
- Search within the currently loaded game records.
- Pagination using Previous and Next controls.

### 3. Genre Analytics
- Analyze game distribution across genres.
- Identify the most popular genres by game count.
- Interactive horizontal bar chart.

### 4. Ratings Analytics
- Total positive ratings.
- Total negative ratings.
- Overall positive rating percentage.
- Positive vs. negative rating visualization.

### 5. Top 10 Games
- Identify the top 10 games by positive rating percentage.
- Display developer, genre, and rating statistics.
- Exclude games with fewer than 1,000 total ratings.

### 6. Release Trends
- Analyze the number of games released each year.
- Visualize historical release trends.

### 7. Platform Analytics
- Analyze games available on Windows, macOS, and Linux.
- Compare platform-wise game distribution.

---

## 📊 Dataset

**Dataset:** Steam Store Games – Clean Dataset

**Source:** Kaggle

The dataset contains information about 27,075 Steam games.

Important columns include:

- `appid`
- `name`
- `release_date`
- `developer`
- `publisher`
- `platforms`
- `genres`
- `categories`
- `positive_ratings`
- `negative_ratings`
- `average_playtime`
- `price`

**Database:** `steam_analytics`

**Main Table:** `steam_games`

**Primary Key:** `appid`

---

## 🔌 API Endpoints

Base URL:

```text
http://127.0.0.1:8000
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome message |
| GET | `/games/count` | Total games count |
| GET | `/games` | Retrieve games with pagination |
| GET | `/games/{appid}` | Retrieve a game by ID |
| GET | `/analytics/genres` | Genre analytics |
| GET | `/analytics/ratings` | Ratings analytics |
| GET | `/analytics/top-games` | Top 10 games |
| GET | `/analytics/releases` | Release trends |
| GET | `/analytics/platforms` | Platform analytics |

Interactive API documentation is available through FastAPI Swagger UI.

```text
http://127.0.0.1:8000/docs
```

---

## 💻 Installation and Setup

### Prerequisites

Install the following:

- Python
- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/dana2597/gamepulse-steam-analytics.git

cd gamepulse-steam-analytics
```

### 2. Set Up Python Environment

```bash
py -m venv .venv
```

Activate the environment on Windows:

```bash
.venv\Scripts\activate
```

Install dependencies:

```bash
py -m pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file in the project root.

Add your PostgreSQL connection details:

```env
DB_HOST=localhost
DB_NAME=steam_analytics
DB_USER=postgres
DB_PASSWORD=your_password
DB_PORT=5432
```

Use your own local database credentials. Never upload `.env` to GitHub.

### 4. Set Up PostgreSQL Database

Create the database:

```sql
CREATE DATABASE steam_analytics;
```

Run the project's database setup and data import scripts as required:

```bash
py db_connection.py
py clean.py
py insert_data.py
```

Ensure the Kaggle dataset is downloaded and placed in the expected local data directory before running the import process.

### 5. Start the Backend

From the project root:

```bash
py -m uvicorn main:app --reload
```

Backend:

```text
http://127.0.0.1:8000
```

### 6. Start the Frontend

Open another terminal:

```bash
cd frontend
```

Install frontend dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Frontend:

```text
http://localhost:5173
```

---

## 📁 Project Structure

```text
gamepulse-steam-analytics/
│
├── data/                  # Local dataset (not committed)
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── GameLibrary.jsx
│   │   ├── GenreAnalytics.jsx
│   │   ├── RatingsAnalytics.jsx
│   │   ├── TopGames.jsx
│   │   ├── ReleaseTrends.jsx
│   │   └── PlatformAnalytics.jsx
│   ├── package.json
│   └── vite.config.js
│
├── clean.py
├── database.py
├── db_connection.py
├── insert_data.py
├── main.py
├── requirements.txt
├── .env.example
├── .gitignore
└── README.md
```

---

## 🔮 Future Enhancements

- Advanced game search and filtering.
- Interactive game comparison.
- More detailed developer and publisher analytics.
- Improved dashboard responsiveness.
- Deployment of the frontend, backend, and database.
- Additional gaming insights and data visualizations.

---

## 👩‍💻 Developer

**Dhana Lakshmi**

Software Developer | React | Python | FastAPI | PostgreSQL

GitHub: [@dana2597](https://github.com/dana2597)

---

⭐ If you find this project interesting, feel free to explore the repository and share your feedback.
