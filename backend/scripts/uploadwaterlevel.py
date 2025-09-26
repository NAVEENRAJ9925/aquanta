import pandas as pd
from pymongo import MongoClient
import logging

# --- Setup logging ---
logging.basicConfig(
    filename="waterlevels_upload_fast.log",
    level=logging.INFO,
    format="%(asctime)s - %(levelname)s - %(message)s"
)

# --- Mongo connection ---
MONGO_URI = "mongodb+srv://naveenraj9925_db_user:YGbxKgKVlQzadrEa@cluster0.bsen6ap.mongodb.net/"
DB_NAME = "test"  # your DB name
WATERLEVELS_COLLECTION = "waterLevels"

client = MongoClient(MONGO_URI)
db = client[DB_NAME]
water_col = db[WATERLEVELS_COLLECTION]

# --- CSV file ---
CSV_FILE = "scripts/all_districts_groundwater.csv"
BATCH_SIZE = 20000  # bigger batches = fewer writes = faster
ALREADY_INSERTED = 100000  # skip already inserted rows

# --- Stream CSV in chunks ---
chunk_size = 50000
row_counter = 0

for chunk in pd.read_csv(CSV_FILE, dtype=str, chunksize=chunk_size, skiprows=range(1, ALREADY_INSERTED+1)):
    docs = []
    for _, row in chunk.iterrows():
        try:
            docs.append({
                "stationCode": row["stationCode"],
                "dataValue": float(row["dataValue"]),
                "unit": row["unit"] if row["unit"] else "m",
                "dataTime": row["dataTime"]
            })
        except Exception as e:
            logging.error(f"Skipping row due to error: {e}")

        # Insert in batches
        if len(docs) >= BATCH_SIZE:
            water_col.insert_many(docs, ordered=False)
            docs = []

    # Insert leftover docs from this chunk
    if docs:
        water_col.insert_many(docs, ordered=False)

    row_counter += len(chunk)
    print(f"✅ Inserted {row_counter + ALREADY_INSERTED} rows so far...")
    logging.info(f"Inserted {row_counter + ALREADY_INSERTED} rows so far...")

print("🚀 Ultra-fast water levels upload completed!")
