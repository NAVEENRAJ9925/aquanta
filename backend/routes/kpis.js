import express from 'express';
import Station from '../models/Station.js';
import WaterLevel from '../models/WaterLevel.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const stationsCount = await Station.countDocuments();
    const latestLevels = await WaterLevel.aggregate([
      { $sort: { dataTime: -1 } },
      { $group: { _id: '$stationCode', dataValue: { $first: '$dataValue' } } }
    ]);

    const levels = latestLevels.map(l => l.dataValue);
    const avgLevel = levels.reduce((a, b) => a + b, 0) / levels.length || 0;
    const criticalCount = levels.filter(l => l > 10).length;

    const kpis = [
      { title: 'Active DWLR Stations', value: stationsCount.toString(), trend: 'up', percentage: (stationsCount / stationsCount * 100).toFixed(1) },
      { title: 'Critical Level Alerts', value: criticalCount.toString(), trend: 'down', percentage: (criticalCount / stationsCount * 100).toFixed(1) },
      { title: 'Average Water Level', value: avgLevel.toFixed(2) + 'm', trend: 'up', percentage: (avgLevel / 15 * 100).toFixed(1) } // assuming max level 15m
    ];

    res.json({ success: true, data: kpis });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
