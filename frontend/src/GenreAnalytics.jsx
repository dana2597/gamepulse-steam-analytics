
import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ChartNoAxesCombined } from "lucide-react";

function GenreAnalytics() {
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/analytics/genres")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to fetch genre analytics");
        }
        return response.json();
      })
      .then((data) => {
        setGenres(data);
      })
      .catch((err) => {
        console.error(err);
        setError("Could not load genre analytics.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const topGenres = genres.slice(0, 10);

  return (
    <section className="analytics-page">
      <div className="analytics-heading">
        <div>
          <span className="eyebrow">STEAM DATA INSIGHTS</span>
          <h1>Genre Analytics</h1>
          <p>Explore how games are distributed across genres.</p>
        </div>

        <div className="analytics-icon">
          <ChartNoAxesCombined size={25} />
        </div>
      </div>

      {loading && <p className="analytics-message">Loading analytics...</p>}

      {error && <p className="library-error">{error}</p>}

      {!loading && !error && (
        <>
          <div className="analytics-stats">
            <div className="stat-card">
              <div className="stat-top">
                <span>GENRE CATEGORIES</span>
                <ChartNoAxesCombined size={20} />
              </div>
              <h3>{genres.length}</h3>
              <p>Unique genre categories</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>TOP GENRE</span>
                <ChartNoAxesCombined size={20} />
              </div>
              <h3>{genres[0]?.genre || "N/A"}</h3>
              <p>
                {genres[0]?.total_games.toLocaleString("en-IN")} games
              </p>
            </div>
          </div>

          <div className="analytics-chart-card">
            <div className="chart-heading">
              <div>
                <h2>Top 10 Game Genres</h2>
                <p>Number of games in each genre</p>
              </div>
              <span className="chart-tag">BY GAME COUNT</span>
            </div>

            <div className="genre-chart">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={topGenres}
                  layout="vertical"
                  margin={{
                    top: 10,
                    right: 35,
                    left: 20,
                    bottom: 10,
                  }}
                >
                  <CartesianGrid
                    stroke="#303039"
                    strokeDasharray="3 3"
                    horizontal={false}
                  />

                  <XAxis
                    type="number"
                    stroke="#92929b"
                    tick={{ fill: "#aaa", fontSize: 11 }}
                  />

                  <YAxis
                    type="category"
                    dataKey="genre"
                    width={125}
                    stroke="#92929b"
                    tick={{ fill: "#ddd", fontSize: 12 }}
                  />

                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#202027",
                      border: "1px solid #444",
                      borderRadius: "8px",
                      color: "#fff",
                    }}
                    formatter={(value) => [
                      Number(value).toLocaleString("en-IN"),
                      "Games",
                    ]}
                  />

                  <Bar
                    dataKey="total_games"
                    fill="#8B5CF6"
                    radius={[0, 5, 5, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default GenreAnalytics;
