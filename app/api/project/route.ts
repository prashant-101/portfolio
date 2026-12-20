
import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("portfolio");

    const result = await db.collection("projects").findOne({});

    const projects = (result?.projects || [])
      .filter((project: any) => project.published === true)
      .sort((a: any, b: any) => a.order - b.order);

    return NextResponse.json({ projects });
  } catch (error) {
    console.error("Project API error:", error);

    return NextResponse.json(
      { error: "Failed to fetch projects" },
      { status: 500 }
    );
  }
}
