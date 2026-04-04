import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const DB_URL = process.env.DB_URL;

export async function connectToDB() {
  await mongoose.connect(DB_URL);
  console.log("DB connection established successfully");
}

const storySchema = new mongoose.Schema({
  name: String,
  description: String,
  votedStatus: Boolean,
  metadata: Array,
  ageRating: Number,
});

const Stories = mongoose.model("Story", storySchema);

export { Stories };
