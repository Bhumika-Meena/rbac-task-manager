const mongoose = require("mongoose");

let hasConnected = false;

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error("MONGO_URI is not configured in environment variables");
  }

  await mongoose.connect(mongoUri);
  hasConnected = true;
  console.log("MongoDB connected");
};

const isDBConnected = () => hasConnected && mongoose.connection.readyState === 1;

module.exports = {
  connectDB,
  isDBConnected,
};
