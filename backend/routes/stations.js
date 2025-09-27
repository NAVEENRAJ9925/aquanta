// routes/stations.js
import express from 'express';
import Station from '../models/Station.js';
import WaterLevel from '../models/WaterLevel.js';

const router = express.Router();

// GET /api/stations?district=XYZ
router.get('/', async (req, res) => {
  try {
    const { district } = req.query;

    // Filter by district if provided
    const query = district ? { district: new RegExp(district, 'i') } : {};
    const stations = await Station.find(query).lean();

    // Get latest water level for each station
    const latestLevels = await WaterLevel.aggregate([
      { $sort: { dataTime: -1 } },
      {
        $group: {
          _id: '$stationCode',
          dataValue: { $first: '$dataValue' },
          unit: { $first: '$unit' },
          dataTime: { $first: '$dataTime' }
        }
      }
    ], { allowDiskUse: true });

    // Map stationCode to latest water level
    const latestMap = {};
    latestLevels.forEach(level => {
      latestMap[level._id] = level;
    });

    // Combine stations with latest water level and compute status
    const stationsWithLatest = stations.map(station => {
      const level = latestMap[station.stationCode];
      const waterLevel = level ? level.dataValue : null;
      const unit = level ? level.unit : null;
      const dataTime = level ? level.dataTime : null;

      return {
        ...station,
        waterLevel,
        unit,
        dataTime,
        status: waterLevel !== null
          ? waterLevel >= 15 ? 'excellent'
          : waterLevel >= 10 ? 'good'
          : waterLevel >= 5 ? 'warning'
          : 'critical'
          : 'no data',
      };
    });

    res.json({ success: true, data: stationsWithLatest });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
