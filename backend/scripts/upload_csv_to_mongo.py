import pandas as pd
from pymongo import MongoClient, InsertOne
from pymongo.errors import AutoReconnect, BulkWriteError
import time
import logging

# --- Setup logging ---
logging.basicConfig(
    filename="upload.log",
    level=logging.INFO,
    format="%(asctime)s - %(levelname)s - %(message)s"
)

# --- Mongo connection ---
client = MongoClient("mongodb+srv://naveenraj9925_db_user:YGbxKgKVlQzadrEa@cluster0.bsen6ap.mongodb.net/")
db = client["your_db"]
stations_col = db["stations"]

# --- Parameters ---
BATCH_SIZE = 5000
CSV_FILE = "scripts/all_districts_groundwater.csv"

# --- Helper: Safe bulk write with retries ---
def safe_bulk_write(col, ops, retries=5):
    for attempt in range(retries):
        try:
            col.bulk_write(ops, ordered=False)
            return True
        except AutoReconnect:
            wait = 2 ** attempt
            logging.warning(f"AutoReconnect, retrying in {wait}s...")
            time.sleep(wait)
        except BulkWriteError as bwe:
            logging.error(f"Bulk write error: {bwe.details}")
            return False
    return False

# --- Upload script ---
df = pd.read_csv(CSV_FILE,low_memory=False, dtype=str)

ops = []
for i, row in df.iterrows():
    doc = row.to_dict()
    ops.append(InsertOne(doc))

    if len(ops) == BATCH_SIZE:
        if safe_bulk_write(stations_col, ops):
            logging.info(f"Inserted up to row {i+1}")
        ops = []

# Final flush
if ops:
    safe_bulk_write(stations_col, ops)
    logging.info("Final batch inserted")
