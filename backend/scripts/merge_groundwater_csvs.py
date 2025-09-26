import pandas as pd
from pathlib import Path

# 📂 Folder with your CSV files
folder = Path("downloads")
all_csvs = list(folder.glob("*.csv"))

valid_dfs = []
skipped_files = []

for f in all_csvs:
    try:
        df = pd.read_csv(f)

        # Skip files with API error format
        if set(df.columns) == {"statusCode", "message", "data"}:
            skipped_files.append(f.name)
            continue

        # Skip completely empty files
        if df.empty:
            skipped_files.append(f.name)
            continue

        valid_dfs.append(df)

    except Exception as e:
        skipped_files.append(f"{f.name} (error: {e})")

# ✅ Merge and drop duplicates
if valid_dfs:
    merged = pd.concat(valid_dfs, ignore_index=True).drop_duplicates()
    output_path = "all_districts_groundwater.csv"
    merged.to_csv(output_path, index=False)

    print(f"✅ Merged {len(valid_dfs)} files into '{output_path}'")
    print(f"📊 Final rows after removing duplicates: {len(merged)}")
else:
    print("❌ No valid CSV files to merge.")

# 📌 Show skipped files
if skipped_files:
    print("\n⚠️ Skipped files:")
    for name in skipped_files:
        print(f" - {name}")
else:
    print("\n✅ No files were skipped.")
