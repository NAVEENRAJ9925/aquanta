// models/WaterLevel.js
import mongoose from 'mongoose';

const waterLevelSchema = new mongoose.Schema({
  stationCode: String,
  dataValue: Number,
  unit: String,
  dataTime: Date,
});

// Index for faster queries
waterLevelSchema.index({ stationCode: 1, dataTime: -1 });

// 👇 force mongoose to use *exactly* "waterLevels"
const WaterLevel = mongoose.model('WaterLevel', waterLevelSchema, 'waterLevels');

export default WaterLevel;
