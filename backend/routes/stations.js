import express from 'express';
import Station from '../models/Station.js';
import WaterLevel from '../models/WaterLevel.js';

const router = express.Router();

// Helper function to get status based on water level
const getStatus = (level) => {
  if (level <= 2) return 'excellent';
  if (level <= 5) return 'good';
  if (level <= 10) return 'warning';
  return 'critical';
};

// GET /api/stations?district=XYZ
router.get('/', async (req, res) => {
  try {
    const { district } = req.query;
    const query = district ? { district: new RegExp(district, 'i') } : {};
    const stations = await Station.find(query).lean();

    // Get latest and previous water levels
    const latestLevels = await WaterLevel.aggregate([
      { $sort: { dataTime: -1 } },
      {
        $group: {
          _id: '$stationCode',
          latestValue: { $first: '$dataValue' },
          latestTime: { $first: '$dataTime' },
          prevValues: { $push: '$dataValue' }, // all sorted descending
        },
      },
    ]);

    const latestMap = {};
    latestLevels.forEach(l => {
      const latestValue = Math.abs(l.latestValue);
      const prevValue = l.prevValues.length > 1 ? Math.abs(l.prevValues[1]) : latestValue;
      latestMap[l._id] = { latestValue, prevValue, latestTime: l.latestTime };
    });

    const stationsWithLatest = stations.map(station => {
      const levelData = latestMap[station.stationCode];
      const waterLevel = levelData ? levelData.latestValue : null;
      const prevValue = levelData ? levelData.prevValue : null;
      const trend = waterLevel !== null && prevValue !== null ? +(waterLevel - prevValue).toFixed(2) : null;
      const status = waterLevel !== null ? getStatus(waterLevel) : 'no data';

      return {
        ...station,
        waterLevel,
        unit: levelData ? 'm' : null,
        dataTime: levelData ? levelData.latestTime : null,
        status,
        trend,
      };
    });

    res.json({ success: true, data: stationsWithLatest });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/stations/critical
router.get('/critical', async (req, res) => {
  try {
    const stations = await Station.find().lean();

    const latestLevels = await WaterLevel.aggregate([
      { $sort: { dataTime: -1 } },
      {
        $group: {
          _id: '$stationCode',
          latestValue: { $first: '$dataValue' },
          latestTime: { $first: '$dataTime' },
          prevValues: { $push: '$dataValue' },
        },
      },
    ]);

    const latestMap = {};
    latestLevels.forEach(l => {
      const latestValue = Math.abs(l.latestValue);
      const prevValue = l.prevValues.length > 1 ? Math.abs(l.prevValues[1]) : latestValue;
      latestMap[l._id] = { latestValue, prevValue, latestTime: l.latestTime };
    });

    const criticalStations = stations
      .map(station => {
        const levelData = latestMap[station.stationCode];
        if (!levelData) return null;

        const waterLevel = levelData.latestValue;
        const prevValue = levelData.prevValue;
        const trend = +(waterLevel - prevValue).toFixed(2);
        const status = getStatus(waterLevel);

        return status === 'critical'
          ? {
              id: station._id,
              name: station.stationName,
              state: station.state,
              level: waterLevel,
              status,
              lastUpdate: levelData.latestTime,
              trend,
            }
          : null;
      })
      .filter(s => s !== null);

    res.json({ success: true, data: criticalStations });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
