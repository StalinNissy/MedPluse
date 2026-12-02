const mongoose = require("mongoose");

let lastDbError = null;

const connectDB = async () => {
  const rawUri = process.env.MONGO_URI || process.env.DB_URL;

  if (!rawUri) {
    lastDbError = "MONGO_URI or DB_URL environment variable is not set.";
    console.error("MongoDB connection string is not set. Set MONGO_URI or DB_URL in your environment.");
    return false;
  }

  const uri = /^mongodb(\+srv)?:\/\//.test(rawUri)
    ? rawUri
    : `mongodb://${rawUri}`;

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
    lastDbError = null;
    console.log("MongoDB Connected");
    return true;
  } catch (error) {
    lastDbError = error.message || String(error);
    console.error("MongoDB connection error:", lastDbError);
    setTimeout(connectDB, 15000);
    return false;
  }
};

const getDBStatus = () => ({
  connected: mongoose.connection.readyState === 1,
  readyState: mongoose.connection.readyState,
  error: lastDbError,
});

module.exports = connectDB;
module.exports.getDBStatus = getDBStatus;