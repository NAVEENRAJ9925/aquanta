// models/Station.js
import mongoose from 'mongoose';

const stationSchema = new mongoose.Schema({
  stationCode: String,
  stationName: String,
  state: String,
  district: String,
  latitude: Number,
  longitude: Number,
});

const Station = mongoose.model('Station', stationSchema, 'stations');

export default Station;
