
import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

function RatingsAnalytics() {
  const [ratings, setRatings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/analytics/ratings")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch ratings");
        }
        return response.json();
      })
      .then((data) => setRatings(data))
      .catch((err) => {
        console.error(err);
        setError("Unable to load ratings analytics.");
      })
      .finally(() => setLoading(false));
  }, []);

  const chartData = ratings
    ? [
        { name: "Positive", value: Number(ratings.total_positive) },
        { name: "Negative", value: Number(ratings.total_negative) },
      ]
    : [];

  return (
    <section className="analytics-page">
      <div className="analytics-heading">
        <div>
          <span className="eyebrow">STEAM DATA INSIGHTS</span>
          <h1>Ratings Analytics</h1>
          <p>Understand player feedback across Steam games.</p>
        </div>
      </div>

      {loading && <p>Loading ratings...</p>}
      {error && <p className="library-error">{error}</p>}

      {!loading && !error && ratings && (
        <>
          <div className="analytics-stats">
            <div className="stat-card">
              <span>Total Positive Ratings</span>
              <h3>{Number(ratings.total_positive).toLocaleString("en-IN")}</h3>
            </div>

            <div className="stat-card">
              <span>Total Negative Ratings</span>
              <h3>{Number(ratings.total_negative).toLocaleString("en-IN")}</h3>
            </div>

            <div className="stat-card">
              <span>Total Ratings</span>
              <h3>{Number(ratings.total_ratings).toLocaleString("en-IN")}</h3>
            </div>

            <div className="stat-card">
              <span>Positive Rating Percentage</span>
              <h3>{ratings.positive_percentage}%</h3>
            </div>
          </div>

          <div className="analytics-chart-card">
            <div className="chart-heading">
              <div>
                <h2>Player Rating Distribution</h2>
                <p>Positive vs negative ratings</p>
              </div>
            </div>

            <div className="genre-chart">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={130}
                    label={({ name, percent }) =>
                      `${name} ${(percent * 100).toFixed(1)}%`
                    }
                  >
                    <Cell fill="#22C55E" />
<Cell fill="#F97316" />
                  </Pie>

                  <Tooltip
                    formatter={(value) =>
                      Number(value).toLocaleString("en-IN")
                    }
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default RatingsAnalytics;
