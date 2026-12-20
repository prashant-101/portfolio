
import clientPromise from "../mongodb";

// Fetch a single project using its slug
export async function getProject(slug: string) {
  const client = await clientPromise;
  const db = client.db("portfolio");

  const result = await db.collection("projects").findOne({});

  console.log("REQUESTED SLUG:", slug);
  console.log("MONGODB DOCUMENT:", JSON.stringify(result, null, 2));

  const projects = result?.projects || [];

  console.log("PROJECT ARRAY:", projects);
  console.log(
    "MATCHING PROJECT:",
    projects.find((p: any) => p.slug === slug)
  );

  return projects.find(
    (p: any) => p.slug === slug && p.published === true
  ) || null;
}

// Fetch all published projects
export async function getAllProjects() {
  const client = await clientPromise;
  const db = client.db("portfolio");

  const result = await db.collection("projects").findOne({});

  const projects = result?.projects || [];

  return projects
    .filter((project: any) => project.published === true)
    .sort((a: any, b: any) => a.order - b.order);
}

// Fetch a single timeline event using its slug
export async function getTimelineEvent(slug: string) {
  const client = await clientPromise;
  const db = client.db("portfolio");

  const result = await db.collection("timeline").findOne({});

  const timeline = result?.timeline || [];

  return timeline.find(
    (event: any) =>
      event.slug === slug && event.published === true
  ) || null;
}

// Fetch all timeline events
export async function getAllTimelineEvents() {
  const client = await clientPromise;
  const db = client.db("portfolio");

  const result = await db.collection("timeline").findOne({});

  const timeline = result?.timeline || [];

  return timeline
    .filter((event: any) => event.published === true)
    .sort((a: any, b: any) => a.order - b.order);
}
