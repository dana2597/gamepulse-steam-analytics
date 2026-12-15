
import { useEffect, useState } from "react";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

import {
  Monitor,
  Laptop,
  Server,
  Layers,
  Globe
} from "lucide-react";

function PlatformAnalytics() {
  const [platforms, setPlatforms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Different colors for each platform
  const COLORS = ["#22D3EE", "#A78BFA", "#FB923C"];

  // Fetch platform analytics from FastAPI
  useEffect(() => {
    fetch("http://127.0.0.1:8000/analytics/platforms")
      .then((response) => {
        if (!response.ok) {
          throw new Error("API request failed");
        }
        return response.json();
      })
      .then((data) => {
        setPlatforms(data.platforms || []);
      })
      .catch((err) => {
        console.error(err);
        setError("Unable to load platform analytics.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // Calculate total platform entries
  const totalEntries = platforms.reduce(
    (sum, item) => sum + Number(item.total_games),
    0
  );

  // Find most popular platform
  const topPlatform = platforms.reduce(
    (top, item) =>
      Number(item.total_games) > Number(top?.total_games || 0)
        ? item
        : top,
    null
  );

  // Platform icons
  const getIcon = (platform) => {
    if (platform === "windows") {
      return <Monitor size={20} />;
    }

    if (platform === "mac") {
      return <Laptop size={20} />;
    }

    if (platform === "linux") {
      return <Server size={20} />;
    }

    return <Globe size={20} />;
  };

  // Calculate percentage
  const getPercentage = (count) => {
    if (!totalEntries) return "0.0";

    return ((Number(count) / totalEntries) * 100).toFixed(1);
  };

  return (
    <section className="analytics-page">

      {/* Page Heading */}
      <div className="analytics-heading">
        <div>
          <span className="eyebrow">STEAM DATA INSIGHTS</span>
          <h1>Platform Analytics</h1>
          <p>
            Explore game availability across different operating systems.
          </p>
        </div>

        <div className="analytics-icon">
          <Layers size={26} />
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <p className="analytics-message">
          Loading platform analytics...
        </p>
      )}

      {/* Error */}
      {error && (
        <p className="library-error">{error}</p>
      )}

      {/* Analytics Content */}
      {!loading && !error && (
        <>

          {/* Statistics Cards */}
          <div className="analytics-stats">

            <div className="stat-card">
              <div className="stat-top">
                <span>PLATFORMS</span>
                <Layers size={20} />
              </div>

              <h3>{platforms.length}</h3>

              <p>Supported operating systems</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>PLATFORM ENTRIES</span>
                <Globe size={20} />
              </div>

              <h3>
                {totalEntries.toLocaleString("en-IN")}
              </h3>

              <p>Total platform assignments</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>TOP PLATFORM</span>
                {getIcon(topPlatform?.platform)}
              </div>

              <h3 className="platform-highlight">
                {topPlatform?.platform || "N/A"}
              </h3>

              <p>
                {Number(
                  topPlatform?.total_games || 0
                ).toLocaleString("en-IN")} games
              </p>
            </div>

          </div>

          {/* Donut Chart */}
          <div className="analytics-chart-card">

            <div className="chart-heading">
              <div>
                <h2>Platform Distribution</h2>
                <p>
                  Game availability by operating system
                </p>
              </div>

              <span className="chart-tag">
                PLATFORM SHARE
              </span>
            </div>

            <div className="platform-chart">

              {platforms.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>

                    <Pie
                      data={platforms}
                      dataKey="total_games"
                      nameKey="platform"
                      cx="50%"
                      cy="50%"
                      innerRadius={85}
                      outerRadius={125}
                      paddingAngle={5}
                      label={({ name, percent }) =>
                        `${name}: ${(percent * 100).toFixed(1)}%`
                      }
                    >

                      {platforms.map((entry, index) => (
                        <Cell
                          key={entry.platform}
                          fill={COLORS[index % COLORS.length]}
                          stroke="none"
                        />
                      ))}

                    </Pie>

                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#202027",
                        border: "1px solid #444",
                        borderRadius: "8px",
                        color: "#fff"
                      }}
                      formatter={(value) => [
                        Number(value).toLocaleString("en-IN"),
                        "Games"
                      ]}
                    />

                    <Legend />

                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <p>No platform data available.</p>
              )}

            </div>

          </div>

          {/* Platform Breakdown */}
          <div className="platform-list-card">

            <div className="chart-heading">
              <div>
                <h2>Platform Breakdown</h2>
                <p>Detailed operating system statistics</p>
              </div>
            </div>

            {platforms.map((item, index) => (

              <div
                className="platform-row"
                key={item.platform}
              >

                <div className="platform-name">

                  <div
                    className="platform-icon"
                    style={{
                      color: COLORS[index % COLORS.length]
                    }}
                  >
                    {getIcon(item.platform)}
                  </div>

                  <div>
                    <strong>{item.platform}</strong>

                    <p>
                      {getPercentage(item.total_games)}% of entries
                    </p>
                  </div>

                </div>

                <div className="platform-count">
                  <strong>
                    {Number(item.total_games).toLocaleString("en-IN")}
                  </strong>

                  <div className="platform-progress">
                    <div
                      style={{
                        width: `${getPercentage(item.total_games)}%`,
                        backgroundColor:
                          COLORS[index % COLORS.length]
                      }}
                    />
                  </div>
                </div>

              </div>

            ))}

          </div>

        </>
      )}

    </section>
  );
}

export default PlatformAnalytics;
