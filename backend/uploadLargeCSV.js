import fs from 'fs';
import path from 'path';
import mongoose from 'mongoose';
import csv from 'csv-parser';
import dotenv from 'dotenv';
import Station from './models/Station.js';
import WaterLevel from './models/WaterLevel.js';

dotenv.config();

const CSV_FILE = path.join('scripts', 'all_districts_groundwater.csv');
const LOG_FILE = path.join('logs', 'upload.log');
const PROGRESS_FILE = path.join('logs', 'progress.json');
const BATCH_SIZE = parseInt(process.env.BATCH_SIZE) || 1000;

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;

// ---------- Logging ----------
const log = (message) => {
  console.log(message);
  fs.appendFileSync(LOG_FILE, `${new Date().toISOString()} - ${message}\n`);
};

// ---------- Progress Helpers ----------
function saveProgress(count) {
  fs.writeFileSync(PROGRESS_FILE, JSON.stringify({ inserted: count }));
}

function loadProgress() {
  if (!fs.existsSync(PROGRESS_FILE)) return 0;
  try {
    const data = JSON.parse(fs.readFileSync(PROGRESS_FILE));
    return data.inserted || 0;
  } catch (e) {
    return 0;
  }
}

db.once('open', async () => {
  log('✅ Connected to MongoDB');

  let batchStations = [];
  let batchWaterLevels = [];
  let totalInserted = loadProgress(); // resume point
  let skipped = 0;

  log(`➡️ Resuming from row ${totalInserted}`);

  const stream = fs.createReadStream(CSV_FILE)
    .pipe(csv())
    .on('data', async (row) => {
      // skip already inserted rows
      if (skipped < totalInserted) {
        skipped++;
        return;
      }

      batchStations.push({
        updateOne: {
          filter: { stationCode: row.stationCode },
          update: {
            $setOnInsert: {
              stationCode: row.stationCode,
              stationName: row.stationName,
              latitude: parseFloat(row.latitude),
              longitude: parseFloat(row.longitude),
              state: row.state,
              district: row.district,
            },
          },
          upsert: true,
        },
      });

      batchWaterLevels.push({
        insertOne: {
          document: {
            stationCode: row.stationCode,
            dataValue: parseFloat(row.dataValue) || null,
            unit: row.unit,
            dataTime: new Date(row.dataTime),
          },
        },
      });

      if (batchStations.length >= BATCH_SIZE) {
        stream.pause();
        try {
          await Promise.all([
            Station.bulkWrite(batchStations, { ordered: false }),
            WaterLevel.bulkWrite(batchWaterLevels, { ordered: false }),
          ]);
          totalInserted += batchStations.length;
          saveProgress(totalInserted);
          log(`Inserted batch of ${batchStations.length} rows. Total: ${totalInserted}`);
          batchStations = [];
          batchWaterLevels = [];
        } catch (err) {
          log(`❌ Error during batch insert: ${err.message}`);
        }
        stream.resume();
      }
    })
    .on('end', async () => {
      if (batchStations.length) {
        try {
          await Promise.all([
            Station.bulkWrite(batchStations, { ordered: false }),
            WaterLevel.bulkWrite(batchWaterLevels, { ordered: false }),
          ]);
          totalInserted += batchStations.length;
          saveProgress(totalInserted);
          log(`Inserted final batch of ${batchStations.length} rows.`);
        } catch (err) {
          log(`❌ Error during final batch insert: ${err.message}`);
        }
      }
      log(`✅ Upload complete. Total rows processed: ${totalInserted}`);
      mongoose.connection.close();
    })
    .on('error', (err) => {
      log(`❌ Stream error: ${err.message}`);
    });
});
