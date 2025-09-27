import os
import pandas as pd
from datetime import datetime
from pymongo import MongoClient, UpdateOne
from pymongo.errors import BulkWriteError

# --- MongoDB connection ---
MONGO_URI = "mongodb+srv://naveenrajr2023ece_db_user:bCUribzFCOQIPj71@cluster0.7g7mzg2.mongodb.net/"
client = MongoClient(MONGO_URI)
db = client["tamilnadu_db"]
stations_col = db["tnStations"]        # Station metadata
tn_col = db["tnWaterLevels"]           # Water level readings

# --- Paths ---
folder_path = "tamilnadu"   # Folder containing district CSVs

# --- Load all CSVs ---
csv_files = [os.path.join(folder_path, f) for f in os.listdir(folder_path) if f.endswith(".csv")]
all_data = []
for file in csv_files:
    df = pd.read_csv(file, dtype=str)
    all_data.append(df)

combined_df = pd.concat(all_data, ignore_index=True)
print(f"📊 Total rows loaded: {len(combined_df)}")

# --- Extract station metadata ---
station_cols = ["stationCode", "stationName", "district", "latitude", "longitude", "basin"]
available_cols = [c for c in station_cols if c in combined_df.columns]

stations_df = combined_df[available_cols].drop_duplicates(subset=["stationCode"])
station_codes_set = set(stations_df["stationCode"])
print(f"✅ Extracted {len(station_codes_set)} unique stations")

# --- Insert station metadata ---
ops = []
for i, row in stations_df.iterrows():
    try:
        doc = {
            "stationCode": row["stationCode"],
            "stationName": row.get("stationName", ""),
            "district": row.get("district", ""),
            "latitude": float(row.get("latitude", 0)) if "latitude" in row and row["latitude"] else 0,
            "longitude": float(row.get("longitude", 0)) if "longitude" in row and row["longitude"] else 0,
            "basin": row.get("basin", "")
        }
        ops.append(UpdateOne(
            {"stationCode": doc["stationCode"]},
            {"$setOnInsert": doc},
            upsert=True
        ))
    except Exception as e:
        print(f"⚠️ Skipping station row {i}, error: {e}")

if ops:
    stations_col.bulk_write(ops, ordered=False)
    print(f"✅ Inserted/Updated {len(ops)} station records")

# --- Ensure required columns for water levels ---
required_cols = ["stationCode", "dataValue", "unit", "dataTime"]
for col in required_cols:
    if col not in combined_df.columns:
        raise ValueError(f"CSV must have column: {col}")

# --- Function to parse custom datetime format ---
def parse_custom_datetime(dt_str):
    try:
        dt_dict = eval(dt_str)
        return datetime(
            year=int(dt_dict["year"]),
            month=int(dt_dict["monthValue"]),
            day=int(dt_dict["dayOfMonth"]),
            hour=int(dt_dict.get("hour", 0)),
            minute=int(dt_dict.get("minute", 0)),
            second=int(dt_dict.get("second", 0))
        )
    except Exception as e:
        print(f"⚠️ Failed to parse datetime: {dt_str}, error: {e}")
        return None

# --- Parse datetimes ---
combined_df["dataTime"] = combined_df["dataTime"].apply(parse_custom_datetime)
combined_df = combined_df.dropna(subset=["dataTime"])
print(f"✅ Rows after parsing datetimes: {len(combined_df)}")

# --- Insert water levels in batches ---
BATCH_SIZE = 5000
ops = []

for i, row in combined_df.iterrows():
    try:
        if row["stationCode"] not in station_codes_set:
            print(f"⚠️ Skipping row {i}, unknown stationCode {row['stationCode']}")
            continue

        doc = {
            "stationCode": row["stationCode"],
            "dataValue": float(row["dataValue"]),
            "unit": row["unit"] if row["unit"] else "m",
            "dataTime": row["dataTime"]
        }

        ops.append(UpdateOne(
            {"stationCode": doc["stationCode"], "dataTime": doc["dataTime"]},
            {"$setOnInsert": doc},
            upsert=True
        ))
    except Exception as e:
        print(f"⚠️ Skipping row {i}, error: {e}")

    if len(ops) >= BATCH_SIZE:
        try:
            tn_col.bulk_write(ops, ordered=False)
            ops = []
            print(f"✅ Inserted/Updated batch up to row {i+1}")
        except BulkWriteError as bwe:
            print(f"Bulk write error: {bwe.details}")
            ops = []

# Insert remaining water level rows
if ops:
    try:
        tn_col.bulk_write(ops, ordered=False)
        print(f"🎉 Inserted/Updated final batch (remaining rows)")
    except BulkWriteError as bwe:
        print(f"Bulk write error: {bwe.details}")

print("🚀 Tamil Nadu stations + water levels upload completed!")



