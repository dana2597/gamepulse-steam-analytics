
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from psycopg2.extras import RealDictCursor


from database import get_connection, release_connection

app = FastAPI(title="GamePulse API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Home API
@app.get("/")
def home():
    return {
        "message": "Welcome to GamePulse API"
    }


# Get total games
@app.get("/games/count")
def get_game_count():

    conn = get_connection()

    try:
        cur = conn.cursor(cursor_factory=RealDictCursor)

        cur.execute("""
            SELECT COUNT(*) AS total_games
            FROM steam_games;
        """)

        result = cur.fetchone()
        cur.close()

        return result

    finally:
        release_connection(conn)


# Get all games

@app.get("/games")
def get_games(page: int = 1, limit: int = 10):

    conn = get_connection()

    try:
        cur = conn.cursor(cursor_factory=RealDictCursor)

        offset = (page - 1) * limit

        cur.execute("""
            SELECT *
            FROM steam_games
            ORDER BY appid
            LIMIT %s OFFSET %s;
        """, (limit, offset))

        games = cur.fetchall()
        cur.close()

        return {
            "games": games,
            "page": page,
            "limit": limit
        }

    finally:
        release_connection(conn)

# Get game by App ID - keep this route last
@app.get("/games/{appid}")
def get_game_by_id(appid: int):

    conn = get_connection()

    try:
        cur = conn.cursor(cursor_factory=RealDictCursor)

        cur.execute("""
            SELECT *
            FROM steam_games
            WHERE appid = %s;
        """, (appid,))

        result = cur.fetchone()
        cur.close()

        return result

    finally:
        release_connection(conn)

# Genre Analytics
@app.get("/analytics/genres")
def get_genre_analytics():

    conn = get_connection()

    try:
        cur = conn.cursor(cursor_factory=RealDictCursor)

        cur.execute("""
            SELECT
                TRIM(genre) AS genre,
                COUNT(*) AS total_games
            FROM steam_games,
            LATERAL UNNEST(STRING_TO_ARRAY(genres, ';')) AS genre
            WHERE genres IS NOT NULL
              AND TRIM(genre) <> ''
            GROUP BY TRIM(genre)
            ORDER BY total_games DESC;
        """)

        result = cur.fetchall()
        cur.close()

        return result

    finally:
        release_connection(conn)

# Game Ratings Analytics
@app.get("/analytics/ratings")
def get_ratings_analytics():

    conn = get_connection()

    try:
        cur = conn.cursor(cursor_factory=RealDictCursor)

        cur.execute("""
            SELECT
                SUM(positive_ratings) AS total_positive,
                SUM(negative_ratings) AS total_negative,
                SUM(positive_ratings + negative_ratings) AS total_ratings,
                ROUND(
                    SUM(positive_ratings)::NUMERIC * 100 /
                    NULLIF(SUM(positive_ratings + negative_ratings), 0),
                    2
                ) AS positive_percentage
            FROM steam_games;
        """)

        result = cur.fetchone()
        cur.close()

        return result

    finally:
        release_connection(conn)


# Top 10 Games Analytics
@app.get("/analytics/top-games")
def get_top_rated_games():

    conn = get_connection()

    try:
        cur = conn.cursor(cursor_factory=RealDictCursor)

        cur.execute("""
            SELECT
                appid,
                name,
                developer,
                genres,
                positive_ratings,
                negative_ratings,

                ROUND(
                    positive_ratings::NUMERIC * 100 /
                    NULLIF(
                        positive_ratings + negative_ratings,
                        0
                    ),
                    2
                ) AS rating_percentage,

                (positive_ratings + negative_ratings) AS total_ratings

            FROM steam_games

            WHERE positive_ratings + negative_ratings >= 1000

            ORDER BY rating_percentage DESC

            LIMIT 10;
        """)

        result = cur.fetchall()
        cur.close()

        return {
            "total_results": len(result),
            "top_games": result
        }

    finally:
        release_connection(conn)


# Game Release Trends Analytics
@app.get("/analytics/releases")
def get_release_trends():

    conn = get_connection()

    try:
        cur = conn.cursor(cursor_factory=RealDictCursor)

        cur.execute("""

SELECT
    EXTRACT(YEAR FROM release_date)::INTEGER AS release_year,
    COUNT(*) AS total_games
FROM steam_games
WHERE release_date IS NOT NULL
GROUP BY EXTRACT(YEAR FROM release_date)
ORDER BY release_year;

        """)

        result = cur.fetchall()
        cur.close()

        return {
            "total_years": len(result),
            "release_trends": result
        }

    finally:
        release_connection(conn)

# Platform Analytics
@app.get("/analytics/platforms")
def get_platform_analytics():

    conn = get_connection()

    try:
        cur = conn.cursor(cursor_factory=RealDictCursor)

        cur.execute("""
            SELECT
                TRIM(platform) AS platform,
                COUNT(*) AS total_games
            FROM steam_games,
            LATERAL UNNEST(STRING_TO_ARRAY(platforms, ';')) AS platform
            WHERE platforms IS NOT NULL
              AND TRIM(platform) <> ''
            GROUP BY TRIM(platform)
            ORDER BY total_games DESC;
        """)

        result = cur.fetchall()
        cur.close()

        total_games = sum(row["total_games"] for row in result)

        return {
            "total_platforms": len(result),
            "total_platform_entries": total_games,
            "platforms": result
        }

    finally:
        release_connection(conn)


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
