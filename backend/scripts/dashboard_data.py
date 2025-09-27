import pandas as pd
from pymongo import MongoClient
from datetime import datetime, timedelta
import json

# --- 1. Connect to MongoDB ---
client = MongoClient("mongodb+srv://naveenrajr2023ece_db_user:bCUribzFCOQIPj71@cluster0.7g7mzg2.mongodb.net/")
db = client["tamilnadu_db"]

stations_col = db["tnStations"]
water_col = db["tnWaterLevels"]

# --- 2. Load data ---
stations = pd.DataFrame(list(stations_col.find()))
water_levels = pd.DataFrame(list(water_col.find()))
water_levels['dataTime'] = pd.to_datetime(water_levels['dataTime'])

# --- 3. Filter recent water levels (last 7 days) ---
days = 7
start_date = datetime.now() - timedelta(days=days)
recent_water = water_levels[water_levels['dataTime'] >= start_date].copy()

# --- Convert negative values to positive ---
recent_water['dataValue'] = recent_water['dataValue'].abs()

# --- 4. Merge station info ---
merged = recent_water.merge(stations, on='stationCode', how='left')

# --- 5. Average water level per station ---
station_avg = merged.groupby('stationCode').agg(
    stationName=('stationName', 'first'),
    district=('district', 'first'),
    avgLevel=('dataValue', 'mean'),
    lastUpdate=('dataTime', 'max')
).reset_index()

# --- 6. Calculate trend per station ---
trend_df = merged.groupby('stationCode').agg(
    firstLevel=('dataValue', 'first'),
    lastLevel=('dataValue', 'last')
).reset_index()
trend_df['trend'] = trend_df['lastLevel'] - trend_df['firstLevel']
station_avg = station_avg.merge(trend_df[['stationCode', 'trend']], on='stationCode', how='left')

# --- 7. Identify critical stations ---
critical_threshold = 3.0
station_avg['status'] = station_avg['avgLevel'].apply(
    lambda x: 'critical' if x < critical_threshold else 'good'
)

# --- 8. District-level summary with status/colors ---
def get_status_color(avg_level):
    if avg_level < 3.0:
        return 'critical', '#ef4444'
    elif avg_level < 6.0:
        return 'warning', '#f97316'
    else:
        return 'good', '#22c55e'

district_summary = merged.groupby('district').agg(
    avgLevel=('dataValue', 'mean'),
    numStations=('stationCode', 'nunique'),
    criticalStations=('dataValue', lambda x: (x < critical_threshold).sum()),
    firstLevel=('dataValue', 'first'),
    lastLevel=('dataValue', 'last')
).reset_index()

district_summary['trend'] = district_summary['lastLevel'] - district_summary['firstLevel']

district_summary[['status', 'color']] = district_summary.apply(
    lambda row: pd.Series(get_status_color(row['avgLevel'])),
    axis=1
)

# --- 9. KPI metrics ---
kpi_metrics = {
    "activeStations": len(stations),
    "criticalAlerts": len(station_avg[station_avg['status'] == 'critical']),
    "averageWaterLevel": round(merged['dataValue'].mean(), 2)
}

# --- 10. Daily averages for charts ---
daily_avg = merged.groupby(merged['dataTime'].dt.date).agg(
    avgLevel=('dataValue', 'mean')
).reset_index()
daily_avg['prediction'] = daily_avg['avgLevel'] * 1.02
daily_avg['date'] = daily_avg['dataTime'].astype(str)
daily_avg = daily_avg[['date', 'avgLevel', 'prediction']]

# --- 11. Prepare critical stations for dashboard ---
critical_stations = station_avg[station_avg['status'] == 'critical'].copy()
critical_stations['lastUpdate'] = critical_stations['lastUpdate'].dt.strftime('%Y-%m-%d %H:%M:%S')
critical_stations['trend'] = critical_stations['trend'].round(2)
critical_stations_list = critical_stations[['stationName', 'district', 'avgLevel', 'status', 'trend', 'lastUpdate']].to_dict(orient='records')

# --- 12. Prepare district summary list ---
district_summary_list = district_summary[['district', 'avgLevel', 'numStations', 'criticalStations', 'status', 'color', 'trend']].to_dict(orient='records')

# --- 13. Final JSON structure for dashboard ---
dashboard_data = {
    "kpiMetrics": kpi_metrics,
    "criticalStations": critical_stations_list,
    "districtSummary": district_summary_list,
    "dailyAverageLevels": daily_avg.to_dict(orient='records')
}

# --- 14. Export JSON ---
with open("dashboard_data.json", "w") as f:
    json.dump(dashboard_data, f, indent=2)

# --- 15. Print JSON ---
print(json.dumps(dashboard_data, indent=2))
