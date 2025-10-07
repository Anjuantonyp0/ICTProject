// db.js
import mongoose from "mongoose";

const connection = async () => {
  try {
    const connectionParams = {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    };

    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is not defined in .env");
    }

    await mongoose.connect(process.env.MONGO_URI, connectionParams);
    console.log("Connected to database successfully");
  } catch (error) {
    console.error("Could not connect to database:", error.message);
    process.exit(1);
  }
};

export default connection;
