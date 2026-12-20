
import dotenv from "dotenv";
import { MongoClient } from "mongodb";
import timelineData from "../data/timeline.json";

dotenv.config({ path: ".env.local" });

const uri = process.env.MONGODB_URI;

async function syncTimeline() {
  if (!uri) {
    throw new Error("MONGODB_URI is missing from .env.local");
  }

  const client = new MongoClient(uri);

  try {
    await client.connect();

    const db = client.db("portfolio");

    const result = await db.collection("timeline").updateOne(
      {},
      {
        $set: {
          timeline: timelineData.timeline,
        },
      },
      { upsert: true }
    );

    console.log("Timeline synchronized successfully!");
    console.log("Matched documents:", result.matchedCount);
    console.log("Modified documents:", result.modifiedCount);
    console.log("Total events:", timelineData.timeline.length);
  } finally {
    await client.close();
  }
}

syncTimeline().catch((error) => {
  console.error("Timeline synchronization failed:", error);
  process.exitCode = 1;
});
