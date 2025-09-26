import express from 'express';
import Station from '../models/Station.js';
import WaterLevel from '../models/WaterLevel.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { state } = req.query;
    const query = state ? { state: new RegExp(state, 'i') } : {};
    const stations = await Station.find(query);

    // Get last available water level for each station
    // Get last available water level for each station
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
], { allowDiskUse: true }); // ✅ Add this option


    // Map stationCode to latest water level
    const latestMap = {};
    latestLevels.forEach(level => {
      latestMap[level._id] = level;
    });

    // Combine stations with latest water level
    const stationsWithLatest = stations.map(station => {
      const level = latestMap[station.stationCode];
      const waterLevel = level ? level.dataValue : null;
      const unit = level ? level.unit : null;
      const dataTime = level ? level.dataTime : null;

      return {
        ...station.toObject(),
        waterLevel,
        unit,
        dataTime,
        status: waterLevel >= 15 ? 'excellent' :
                waterLevel >= 10 ? 'good' :
                waterLevel >= 5 ? 'warning' :
                waterLevel !== null ? 'critical' : 'no data',
      };
    });

    res.json({ success: true, data: stationsWithLatest });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
