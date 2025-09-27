// routes/waterLevels.js
import express from 'express';
import WaterLevel from '../models/WaterLevel.js';

const router = express.Router();

// GET /api/water-levels/latest?stationCode=XYZ
router.get('/latest', async (req, res) => {
  try {
    const { stationCode } = req.query;
    if (!stationCode) {
      return res.status(400).json({ success: false, message: 'stationCode query parameter is required' });
    }

    // Get last available water level for the station
    const latest = await WaterLevel.find({ stationCode })
      .sort({ dataTime: -1 }) // descending order
      .limit(1)
      .lean();

    if (!latest[0]) {
      return res.json({ success: true, data: null });
    }

    res.json({
      success: true,
      data: {
        stationCode: latest[0].stationCode,
        dataValue: latest[0].dataValue,
        unit: latest[0].unit,
        dataTime: latest[0].dataTime
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
