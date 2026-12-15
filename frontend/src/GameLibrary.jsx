
import { useEffect, useState } from "react";
import { Search, Gamepad2, ChevronLeft, ChevronRight } from "lucide-react";

function GameLibrary() {
  const [games, setGames] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [hasNext, setHasNext] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError("");

    fetch(`http://127.0.0.1:8000/games?page=${page}&limit=${limit}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("API request failed");
        }
        return response.json();
      })
      .then((data) => {
        setGames(data.games);
        setHasNext(data.games.length === limit);
      })
      .catch((err) => {
        console.error(err);
        setError("Unable to load games.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [page, limit]);

  const filteredGames = games.filter((game) =>
    game.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="library-page">

      <div className="library-heading">
        <div>
          <span className="eyebrow">EXPLORE THE COLLECTION</span>
          <h1>Game Library</h1>
          <p>Discover games from the Steam database.</p>
        </div>

        <div className="library-count">
          <Gamepad2 size={20} />
          {games.length} GAMES LOADED
        </div>
      </div>

      <div className="library-search">
        <Search size={19} />
        <input
          type="text"
          placeholder="Search games on this page..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      {loading && <p className="library-message">Loading games...</p>}
      {error && <p className="library-error">{error}</p>}

      {!loading && !error && (
        <>
          <p className="results-count">
            Showing {filteredGames.length} matching games on page {page}
          </p>

          <div className="games-table-wrapper">
            <table className="games-table">
              <thead>
                <tr>
                  <th>APP ID</th>
                  <th>GAME NAME</th>
                  <th>RELEASE DATE</th>
                  <th>DEVELOPER</th>
                  <th>GENRE</th>
                  <th>PRICE</th>
                  <th>POSITIVE RATINGS</th>
                </tr>
              </thead>

              <tbody>
                {filteredGames.map((game) => (
                  <tr key={game.appid}>
                    <td>{game.appid}</td>
                    <td className="game-name">{game.name}</td>
                    <td>{game.release_date}</td>
                    <td>{game.developer}</td>
                    <td>{game.genres}</td>
                    <td>${Number(game.price).toFixed(2)}</td>
                    <td>
                      {game.positive_ratings?.toLocaleString("en-IN")}
                    </td>
                  </tr>
                ))}

                {filteredGames.length === 0 && (
                  <tr>
                    <td colSpan="7" className="empty-result">
                      No matching games found on this page.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <button
              className="page-button"
              disabled={page === 1}
              onClick={() => {
                setPage((currentPage) => currentPage - 1);
                setSearch("");
              }}
            >
              <ChevronLeft size={18} />
              Previous
            </button>

            <span className="page-number">Page {page}</span>

            <button
              className="page-button"
              disabled={!hasNext}
              onClick={() => {
                setPage((currentPage) => currentPage + 1);
                setSearch("");
              }}
            >
              Next
              <ChevronRight size={18} />
            </button>
          </div>
        </>
      )}

    </section>
  );
}

export default GameLibrary;
