
import os
from pathlib import Path

import psycopg2
from dotenv import load_dotenv

# Load environment variables from project root
load_dotenv(Path(__file__).resolve().parent / ".env")

try:
    conn = psycopg2.connect(
        host=os.getenv("DB_HOST"),
        database=os.getenv("DB_NAME"),
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD"),
        port=int(os.getenv("DB_PORT", 5432))
    )

    print("PostgreSQL connected successfully!")

    cur = conn.cursor()

    cur.execute("""
        CREATE TABLE IF NOT EXISTS steam_games (
            appid BIGINT PRIMARY KEY,
            name TEXT,
            release_date DATE,
            english INTEGER,
            developer TEXT,
            publisher TEXT,
            platforms TEXT,
            required_age INTEGER,
            categories TEXT,
            genres TEXT,
            steamspy_tags TEXT,
            achievements INTEGER,
            positive_ratings INTEGER,
            negative_ratings INTEGER,
            average_playtime INTEGER,
            median_playtime INTEGER,
            owners TEXT,
            price NUMERIC(10,2)
        );
    """)

    conn.commit()
    print("Table created successfully!")

except Exception as e:
    print("Database error:", e)
    raise

finally:
    if "cur" in locals():
        cur.close()

    if "conn" in locals():
        conn.close()
