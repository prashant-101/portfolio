import { NextResponse } from "next/server";
import { getAllTimelineEvents } from "@/lib/DATA/getPortfolioData";

export async function GET() {
  try {
    const timeline = await getAllTimelineEvents();

    return NextResponse.json({
      timeline: timeline.map((item: any) => ({
        id: item.id ?? item._id?.toString(),
        slug: item.slug,
        title: item.title,
        year: String(item.year ?? item.date ?? ""),
        description: item.description ?? "",
        image: item.image ?? item.coverImage ?? "",
        category: item.category ?? "",
        order: item.order ?? 0,
      })),
    });
  } catch (error) {
    console.error("Timeline API error:", error);

    return NextResponse.json(
      { message: "Failed to fetch timeline events" },
      { status: 500 }
    );
  }
}