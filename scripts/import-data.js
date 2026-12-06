
const mongoose = require("mongoose");
const csv = require("csvtojson");
const path = require("path");
const { loadEnvConfig } = require("@next/env");

loadEnvConfig(process.cwd());

const DATA_DIR = path.join(process.cwd(), "server", "data", "clean");

const files = [
  ["customers.csv", "customers", "customer_id"],
  ["providers.csv", "providers", "provider_id"],
  ["services.csv", "services", "service_id"],
  ["bookings.csv", "bookings", "booking_id"],
  ["payments.csv", "payments", "payment_id"],
  ["reviews.csv", "reviews", "review_id"],
  ["provider_availability.csv", "provider_availability", null],
];

async function importData() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB Connected!");

    for (const [file, collectionName, idField] of files) {
      const filePath = path.join(DATA_DIR, file);
      const records = await csv({ checkType: true }).fromFile(filePath);

      if (idField) {
        const operations = records.map((record) => ({
          replaceOne: {
            filter: { [idField]: record[idField] },
            replacement: record,
            upsert: true,
          },
        }));

        if (operations.length) {
          await mongoose.connection
            .collection(collectionName)
            .bulkWrite(operations);
        }
      } else {
        console.log(
          `${file}: ${records.length} rows read. Availability import skipped for now.`
        );
        continue;
      }

      console.log(`${collectionName}: ${records.length} records imported`);
    }

    console.log("DATA IMPORT COMPLETED!");
  } catch (error) {
    console.error("IMPORT ERROR:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

importData();

