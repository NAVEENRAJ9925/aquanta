import express from 'express';
import WaterLevel from '../models/WaterLevel.js';

const router = express.Router();

// GET /api/water-levels/latest?stationCode=XYZ
router.get('/latest', async (req, res) => {
  try {
    const { stationCode } = req.query;
    if (!stationCode) return res.status(400).json({ success: false, message: 'stationCode required' });

    const latest = await WaterLevel.find({ stationCode })
      .sort({ dataTime: -1 })
      .limit(1)
      .lean();

    if (!latest[0]) return res.json({ success: true, data: null });

    res.json({ success: true, data: latest[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/water-levels/trend?stationCode=XYZ&days=7
router.get('/trend', async (req, res) => {
  try {
    const { stationCode, days = 7 } = req.query;
    if (!stationCode) return res.status(400).json({ success: false, message: 'stationCode required' });

    const since = new Date();
    since.setDate(since.getDate() - Number(days));

    const levels = await WaterLevel.find({
      stationCode,
      dataTime: { $gte: since }
    })
      .sort({ dataTime: 1 })
      .lean();

    res.json({
      success: true,
      data: levels.map(l => ({
        date: l.dataTime.toISOString().split('T')[0],
        level: l.dataValue,
        prediction: l.dataValue + (Math.random() * 0.5 - 0.25) // mock prediction
      }))
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
