
import os
from dotenv import load_dotenv
from psycopg2.pool import SimpleConnectionPool

# Load environment variables
load_dotenv()

# Create reusable connection pool
pool = SimpleConnectionPool(
    1,
    10,
    host=os.getenv("DB_HOST"),
    database=os.getenv("DB_NAME"),
    user=os.getenv("DB_USER"),
    password=os.getenv("DB_PASSWORD"),
    port=int(os.getenv("DB_PORT", 5432))
)

def get_connection():
    return pool.getconn()

def release_connection(conn):
    pool.putconn(conn)
