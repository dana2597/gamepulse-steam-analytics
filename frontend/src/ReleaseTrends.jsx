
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
import { CalendarDays, TrendingUp } from "lucide-react";

function ReleaseTrends() {
  const [releases, setReleases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/analytics/releases")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch release trends");
        }
        return response.json();
      })
      .then((data) => {
        setReleases(data.release_trends || []);
      })
      .catch((err) => {
        console.error(err);
        setError("Unable to load release trends.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const highestYear = releases.reduce(
    (max, item) => Math.max(max, Number(item.total_games)),
    0
  );

  const peakYear = releases.find(
    (item) => Number(item.total_games) === highestYear
  );

  return (
    <section className="analytics-page">
      <div className="analytics-heading">
        <div>
          <span className="eyebrow">STEAM DATA INSIGHTS</span>
          <h1>Release Trends</h1>
          <p>Explore the number of Steam games released each year.</p>
        </div>

        <div className="analytics-icon">
          <CalendarDays size={26} />
        </div>
      </div>

      {loading && (
        <p className="analytics-message">Loading release trends...</p>
      )}

      {error && <p className="library-error">{error}</p>}

      {!loading && !error && (
        <>
          <div className="analytics-stats">
            <div className="stat-card">
              <div className="stat-top">
                <span>YEARS ANALYSED</span>
                <CalendarDays size={20} />
              </div>
              <h3>{releases.length}</h3>
              <p>Unique release years</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>PEAK RELEASE YEAR</span>
                <TrendingUp size={20} />
              </div>
              <h3>{peakYear?.release_year ?? "N/A"}</h3>
              <p>
                {highestYear.toLocaleString("en-IN")} games released
              </p>
            </div>
          </div>

          <div className="analytics-chart-card">
            <div className="chart-heading">
              <div>
                <h2>Games Released by Year</h2>
                <p>Annual game release distribution</p>
              </div>
              <span className="chart-tag">YEARLY TREND</span>
            </div>

            <div className="release-chart">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={releases}
                  margin={{
                    top: 15,
                    right: 20,
                    left: 10,
                    bottom: 20,
                  }}
                >
                  <CartesianGrid
                    stroke="#303039"
                    strokeDasharray="3 3"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="release_year"
                    stroke="#92929b"
                    tick={{ fill: "#aaa", fontSize: 11 }}
                  />

                  <YAxis
                    stroke="#92929b"
                    tick={{ fill: "#aaa", fontSize: 11 }}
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
                      "Games Released",
                    ]}
                    labelFormatter={(label) => `Year: ${label}`}
                  />

                  <Bar
                    dataKey="total_games"
                    fill="#d34b4b"
                    radius={[5, 5, 0, 0]}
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

export default ReleaseTrends;
