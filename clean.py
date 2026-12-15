import pandas as pd

df = pd.read_csv("data/steam.csv")

# 1. Display first five records
# print(df.head())

# 2. Display number of rows and columns
# print(df.shape)

# 3. Display column names
# print(df.columns)

# 4. Check missing values
# print(df.isnull().sum())

# 5. Display data types
# print(df.dtypes)

# print(df.duplicated().sum())

print(df["genres"].nunique())
print(df["release_date"].nunique())
print(df["developer"].nunique())
# Create a copy of original dataset
clean_df = df.copy()

# Remove duplicate rows
clean_df = clean_df.drop_duplicates()

# Remove rows without game names
clean_df = clean_df.dropna(subset=["name"])

# Remove extra spaces from text columns
text_columns = clean_df.select_dtypes(include="object").columns

for col in text_columns:
    clean_df[col] = clean_df[col].str.strip()

# Check missing values again
print(clean_df.isnull().sum())
# Convert release_date into date format
clean_df["release_date"] = pd.to_datetime(
    clean_df["release_date"],
    errors="coerce"
)

# Convert numeric columns
numeric_columns = [
    "required_age",
    "achievements",
    "positive_ratings",
    "negative_ratings",
    "average_playtime",
    "median_playtime",
    "price"
]

for col in numeric_columns:
    clean_df[col] = pd.to_numeric(clean_df[col], errors="coerce")
print("Original records:", len(df))
print("Cleaned records:", len(clean_df))

print("Duplicate records:", clean_df.duplicated().sum())

print("Missing values:")
print(clean_df.isnull().sum())

print("Data types:")
print(clean_df.dtypes)