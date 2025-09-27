import os
import pandas as pd

# Folder containing Tamil Nadu district CSVs
TN_FOLDER = "tamilnadu/"

# Output file
OUTPUT_FILE = "tamilnadu_combined.csv"

# List all CSV files
csv_files = [f for f in os.listdir(TN_FOLDER) if f.endswith(".csv")]

# Initialize empty list
df_list = []

# Loop through files and read
for file_name in csv_files:
    file_path = os.path.join(TN_FOLDER, file_name)
    print(f"Reading {file_name}...")
    df = pd.read_csv(file_path, dtype=str)
    df_list.append(df)

# Concatenate all dataframes
combined_df = pd.concat(df_list, ignore_index=True)

# Optional: remove duplicates
combined_df.drop_duplicates(subset=["stationCode", "dataTime"], inplace=True)

# Save combined CSV
combined_df.to_csv(OUTPUT_FILE, index=False)
print(f"✅ Combined CSV saved at {OUTPUT_FILE}")
print(f"Total rows: {len(combined_df)}")
