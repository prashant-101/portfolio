import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  const client = await clientPromise;
  const db = client.db("portfolio");

  const document = await db.collection("projects").findOne({});

  const projects = document?.projects ?? [];
  const project = projects.find(
    (item: any) => item.slug.toLowerCase() === slug.toLowerCase()
  );

  if (!project) {
    return NextResponse.json(
      { error: "Project not found", searchedSlug: slug, availableSlugs: projects.map((p: any) => p.slug) },
      { status: 404 }
    );
  }

  return NextResponse.json({ project });
}