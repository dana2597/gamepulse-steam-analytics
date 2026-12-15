
import { useEffect, useState } from "react";
import { Trophy, Medal, TrendingUp } from "lucide-react";

function TopGames() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/analytics/top-games")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch top games");
        }
        return response.json();
      })
      .then((data) => {
        setGames(data.top_games || []);
      })
      .catch((err) => {
        console.error(err);
        setError("Unable to load top games.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <section className="analytics-page">
      <div className="analytics-heading">
        <div>
          <span className="eyebrow">STEAM DATA INSIGHTS</span>
          <h1>Top Rated Games</h1>
          <p>Discover the games with the highest positive player ratings.</p>
        </div>

        <div className="analytics-icon">
          <Trophy size={26} />
        </div>
      </div>

      {loading && <p className="analytics-message">Loading top games...</p>}

      {error && <p className="library-error">{error}</p>}

      {!loading && !error && (
        <>
          <div className="stat-card top-games-summary">
            <div className="stat-top">
              <span>GAMES ANALYSED</span>
              <TrendingUp size={20} />
            </div>
            <h3>{games.length}</h3>
            <p>Top 10 games by positive rating percentage</p>
          </div>

          <div className="analytics-chart-card top-games-card">
            <div className="chart-heading">
              <div>
                <h2>Game Rankings</h2>
                <p>Minimum 1,000 player ratings per game</p>
              </div>
              <span className="chart-tag">TOP 10</span>
            </div>

            <div className="top-games-table-wrapper">
              <table className="top-games-table">
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Game</th>
                    <th>Developer</th>
                    <th>Genre</th>
                    <th>Positive Ratings</th>
                    <th>Rating %</th>
                  </tr>
                </thead>

                <tbody>
                  {games.map((game, index) => (
                    <tr key={game.appid}>
                      <td>
                        <span className="game-rank">
                          {index === 0 ? (
                            <Trophy size={19} />
                          ) : index < 3 ? (
                            <Medal size={19} />
                          ) : (
                            `#${index + 1}`
                          )}
                        </span>
                      </td>

                      <td className="top-game-name">{game.name}</td>
                      <td>{game.developer}</td>
                      <td>{game.genres}</td>
                      <td>
                        {Number(game.positive_ratings).toLocaleString("en-IN")}
                      </td>
                      <td>
                        <span className="rating-percentage">
                          {Number(game.rating_percentage).toFixed(2)}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default TopGames;
