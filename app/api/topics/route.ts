import { connectToDatabase } from "../../lib/mongodb";
import Topic from "../../lib/models/Topic";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    await connectToDatabase();

    const body = await req.json();

    const newTopic = await Topic.create(body);

    return NextResponse.json(newTopic);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to create topic" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await connectToDatabase();

    const topics = await Topic.find({});

    return NextResponse.json(topics);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to fetch topics" },
      { status: 500 }
    );
  }
}