
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Gamepad2,
  ChartNoAxesCombined,
  Compass,
  Settings,
  Search,
  Bell,
  Database,
  TrendingUp,
  Menu,
  ArrowUpRight,
  Monitor,
  Star,
  Laptop,
  Server,
  Trophy,
  CalendarDays
} from "lucide-react";

import "./App.css";
import GameLibrary from "./GameLibrary";
import GenreAnalytics from "./GenreAnalytics";
import RatingsAnalytics from "./RatingsAnalytics";
import TopGames from "./TopGames";
import ReleaseTrends from "./ReleaseTrends";
import PlatformAnalytics from "./PlatformAnalytics";

function App() {
  const [totalGames, setTotalGames] = useState(null);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(false);
  const [activePage, setActivePage] = useState("Overview");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/games/count")
      .then((response) => {
        if (!response.ok) {
          throw new Error("API request failed");
        }
        return response.json();
      })
      .then((data) => {
        setTotalGames(data.total_games);
        setApiError(false);
      })
      .catch((error) => {
        console.error("GamePulse API error:", error);
        setApiError(true);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">G</div>
          <div>
            <h2>GAME<span>PULSE</span></h2>
            <small>GAMING INTELLIGENCE</small>
          </div>
        </div>

        <div className="nav-label">MAIN MENU</div>

        <nav className="navigation">
          <a
  className={`nav-item ${activePage === "Overview" ? "active" : ""}`}
  href="#"
  onClick={(event) => {
    event.preventDefault();
    setActivePage("Overview");
  }}
>
  <LayoutDashboard size={19} /> Overview
</a>
          <a
  className={`nav-item ${activePage === "Game Library" ? "active" : ""}`}
  href="#"
  onClick={(event) => {
    event.preventDefault();
    setActivePage("Game Library");
  }}
>
  <Gamepad2 size={19} /> Game Library
</a>
<a
  className={`nav-item ${activePage === "Ratings" ? "active" : ""}`}
  href="#"
  onClick={(event) => {
    event.preventDefault();
    setActivePage("Ratings");
  }}
>
  <Star size={19} /> Ratings
</a>
          <a
  className={`nav-item ${activePage === "Analytics" ? "active" : ""}`}
  href="#"
  onClick={(event) => {
    event.preventDefault();
    setActivePage("Analytics");
  }}
>
  <ChartNoAxesCombined size={19} /> Analytics
</a>

<a
  className={`nav-item ${activePage === "Top Games" ? "active" : ""}`}
  href="#"
  onClick={(event) => {
    event.preventDefault();
    setActivePage("Top Games");
  }}
>
  <Trophy size={19} /> Top Games
</a>
<a
  className={`nav-item ${activePage === "Releases" ? "active" : ""}`}
  href="#"
  onClick={(event) => {
    event.preventDefault();
    setActivePage("Releases");
  }}
>
  <CalendarDays size={19} /> Releases
</a>
<a
  className={`nav-item ${activePage === "Platforms" ? "active" : ""}`}
  href="#"
  onClick={(event) => {
    event.preventDefault();
    setActivePage("Platforms");
  }}
>
  <Monitor size={19} /> Platforms
</a>


        </nav>

        <div className="sidebar-bottom">
          <a className="nav-item" href="#">
            <Settings size={19} /> Settings
          </a>
          <div className="profile">
            <div className="avatar">GP</div>
            <div>
              <strong>GamePulse</strong>
              <small>Administrator</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <button className="mobile-menu" aria-label="Menu">
            <Menu size={22} />
          </button>
          <div className="breadcrumb">DASHBOARD / OVERVIEW</div>
          <div className="top-actions">

            <div className="top-avatar">GP</div>
          </div>
        </header>


<section className="dashboard">

  {activePage === "Game Library" ? (
    <GameLibrary />

  ) : activePage === "Analytics" ? (
    <GenreAnalytics />

  ) : activePage === "Ratings" ? (
    <RatingsAnalytics />

  ) : activePage === "Top Games" ? (
    <TopGames />

  ) : activePage === "Releases" ? (
    <ReleaseTrends />

  ) : activePage === "Platforms" ? (
    <PlatformAnalytics />

  ) : (
    <>
      <div className="hero">
            <div className="hero-content">
              <span className="eyebrow">THE WORLD OF GAMING DATA</span>
              <h1>BEYOND THE<br /><span>GAME.</span></h1>
              <p>
                Explore the Steam gaming universe.
                Discover trends, analyse data and find your next favourite game.
              </p>
              <button className="explore-button" onClick={() => setActivePage("Game Library")}>
                EXPLORE LIBRARY <ArrowUpRight size={17} />
              </button>
            </div>
            <div className="hero-decoration">
              <Gamepad2 size={150} strokeWidth={0.8} />
              <span>GP / 001</span>
            </div>
            <div className="hero-index">01 â€” GAMEPULSE INTELLIGENCE</div>
          </div>

          <div className="section-heading">
            <div>
              <span className="eyebrow">YOUR DATA AT A GLANCE</span>
              <h2>Dashboard Overview</h2>
            </div>
            <span className="live-label">
              <span className="live-dot"></span> LIVE DATA
            </span>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-top">
                <span>TOTAL GAMES</span>
                <Gamepad2 size={20} />
              </div>
              <h3>
                {loading
                  ? "..."
                  : apiError
                    ? "Unavailable"
                    : totalGames?.toLocaleString("en-IN")}
              </h3>
              <p>Games in Steam database</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>DATA SOURCE</span>
                <Database size={20} />
              </div>
              <h3>STEAM</h3>
              <p>Steam Store Games dataset</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>API STATUS</span>
                <TrendingUp size={20} />
              </div>
              <h3 className={apiError ? "error-text" : "success-text"}>
                {loading ? "CHECKING" : apiError ? "OFFLINE" : "CONNECTED"}
              </h3>
              <p>FastAPI + PostgreSQL</p>
            </div>
          </div>

          {apiError && (
            <p className="error-message">
              Could not connect to the API. Check that your FastAPI server is running.
            </p>
          )}

          <div className="bottom-section">
            <div>
              <span className="eyebrow">COMING NEXT</span>
              <h2>Gaming Analytics</h2>
              <p>
                Release trends, game genres, pricing insights and more.
                We'll build these using your real Steam dataset.
              </p>
            </div>
            <span className="coming-soon">01 / 04</span>
          </div>

          <footer>
            <span>GAMEPULSE Â© 2026</span>
            <span>POWERED BY PYTHON Â· REACT Â· POSTGRESQL</span>
          </footer>
    </>
  )}




        </section>
      </main>
    </div>
  );
}

export default App;
