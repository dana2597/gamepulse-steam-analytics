import pandas as pd
from psycopg2.extras import execute_values

from db_connection import conn, cur

# Load cleaned data
clean_df = pd.read_csv("data/steam.csv")

# Convert date
clean_df["release_date"] = pd.to_datetime(
    clean_df["release_date"], errors="coerce"
).dt.date

# Handle missing values
clean_df = clean_df.astype(object).where(
    pd.notna(clean_df), None
)

rows = list(clean_df.itertuples(index=False, name=None))

query = """
INSERT INTO steam_games (
    appid, name, release_date, english, developer,
    publisher, platforms, required_age, categories,
    genres, steamspy_tags, achievements,
    positive_ratings, negative_ratings,
    average_playtime, median_playtime, owners, price
)
VALUES %s
ON CONFLICT (appid) DO NOTHING;
"""

execute_values(cur, query, rows, page_size=1000)

conn.commit()
cur.close()
conn.close()

print("Records inserted:", len(rows))