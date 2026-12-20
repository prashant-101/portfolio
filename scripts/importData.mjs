import { MongoClient } from "mongodb";
import projectsData from "../data/projects.json" with { type: "json" };
import timelineData from "../data/timeline.json" with { type: "json" };
import "dotenv/config";

const client = new MongoClient(process.env.MONGODB_URI);

async function importData() {
  try {
    await client.connect();

    const db = client.db("portfolio");

    const projects = db.collection("projects");
    const timeline = db.collection("timeline");

    await projects.createIndex({ id: 1 }, { unique: true });
    await projects.createIndex({ slug: 1 }, { unique: true });

    await timeline.createIndex({ id: 1 }, { unique: true });
    await timeline.createIndex({ slug: 1 }, { unique: true });

    for (const item of projectsData.projects) {
      const { id, ...data } = item;

      await projects.updateOne(
        { id },
        { $set: { id, ...data } },
        { upsert: true }
      );
    }

    for (const item of timelineData.timeline) {
      const { id, ...data } = item;

      await timeline.updateOne(
        { id },
        { $set: { id, ...data } },
        { upsert: true }
      );
    }

    console.log("Projects and timeline imported successfully!");

  } catch (error) {
    console.error(error);
  } finally {
    await client.close();
  }
}

importData();