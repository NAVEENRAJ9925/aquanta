// models/Station.js
import mongoose from 'mongoose';

const stationSchema = new mongoose.Schema({
  stationCode: String,
  stationName: String,
  district: String,
  latitude: Number,
  longitude: Number,
  basin: String, // add this too
});

const Station = mongoose.model('Station', stationSchema, 'tnStations'); // ✅ match your collection name

export default Station;
