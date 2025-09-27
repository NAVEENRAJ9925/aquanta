import React, { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid,
} from "recharts";

// Dummy fetch function to mimic your JSON data
import dashboardData from "./dashboard_data.json"; // save your JSON as this file

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    // Simulate API fetch
    setData(dashboardData);
  }, []);

  if (!data) return <div>Loading...</div>;

  const { kpiMetrics, criticalStations, districtSummary, dailyAverageLevels } = data;

  return (
    <div className="p-6 space-y-6 mt-28"> {/* pt-20 to push content below navbar */}
      {/* KPI Cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-blue-500 text-white p-4 rounded shadow">
          <h3 className="text-lg font-bold">Active Stations</h3>
          <p className="text-2xl">{kpiMetrics.activeStations}</p>
        </div>
        <div className="bg-red-500 text-white p-4 rounded shadow">
          <h3 className="text-lg font-bold">Critical Alerts</h3>
          <p className="text-2xl">{kpiMetrics.criticalAlerts}</p>
        </div>
        <div className="bg-green-500 text-white p-4 rounded shadow">
          <h3 className="text-lg font-bold">Average Water Level</h3>
          <p className="text-2xl">{kpiMetrics.averageWaterLevel.toFixed(2)}</p>
        </div>
      </div>

      {/* Critical Stations Table */}
      <div className="overflow-x-auto">
        <h2 className="text-xl font-bold mb-2">Critical Stations</h2>
        <table className="min-w-full border bg-white"> {/* table bg white */}
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2 border">Station</th>
              <th className="p-2 border">District</th>
              <th className="p-2 border">Avg Level</th>
              <th className="p-2 border">Trend</th>
              <th className="p-2 border">Last Update</th>
            </tr>
          </thead>
          <tbody>
            {criticalStations.map((station, i) => (
              <tr key={i} className="hover:bg-gray-100">
                <td className="p-2 border">{station.stationName}</td>
                <td className="p-2 border">{station.district}</td>
                <td className="p-2 border">{station.avgLevel.toFixed(2)}</td>
                <td className="p-2 border">{station.trend.toFixed(2)}</td>
                <td className="p-2 border">{station.lastUpdate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* District Summary Chart */}
      <div className="p-4 bg-white rounded shadow"> {/* white background */}
        <h2 className="text-xl font-bold mb-2">District Average Levels</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={districtSummary}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="district" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="avgLevel" fill="#ef4444" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Daily Average Levels Chart */}
      <div className="p-4 bg-white rounded shadow"> {/* white background */}
        <h2 className="text-xl font-bold mb-2">Daily Average Levels</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={dailyAverageLevels}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="avgLevel" stroke="#1d4ed8" />
            <Line type="monotone" dataKey="prediction" stroke="#f59e0b" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
