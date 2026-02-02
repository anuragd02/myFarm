import { list } from "@vercel/blob"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const prefix = searchParams.get("prefix") || "plants"

  try {
    const { blobs } = await list({ prefix })
    return NextResponse.json({ success: true, images: blobs })
  } catch (error) {
    console.error("Error listing images:", error)
    return NextResponse.json({ success: false, error: "Failed to list images" }, { status: 500 })
  }
}
