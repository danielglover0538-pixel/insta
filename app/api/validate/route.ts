
import { NextRequest, NextResponse } from "next/server";

function safeMediaUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;

  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();

    const allowed =
      host.endsWith(".fbcdn.net") ||
      host === "fbcdn.net" ||
      host.endsWith(".cdninstagram.com") ||
      host === "cdninstagram.com";

    if (url.protocol !== "https:" || !allowed) {
      return null;
    }

    return url.toString();
  } catch {
    return null;
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = process.env.EASYDOWN_API_KEY;

    if (!token || token === "your_api_token_here") {
      return NextResponse.json(
        { success: false, message: "API key is not configured." },
        { status: 503 }
      );
    }

    const body = await request.json();
const rawUrl = typeof body.url === "string" ? body.url.trim() : "";

if (!rawUrl || !/^https?:\/\//i.test(rawUrl) && !rawUrl.includes("instagram.com")) {
  return NextResponse.json(
    { success: false, message: "Please paste a valid Instagram link." },
    { status: 400 }
  );
}

    if (typeof rawUrl !== "string") {
      return NextResponse.json(
        { success: false, message: "Please enter an Instagram URL." },
        { status: 400 }
      );
    }

    let postUrl: URL;

try {
  const cleanedUrl = rawUrl.trim();
  const normalizedUrl = cleanedUrl.startsWith("http://") ||
    cleanedUrl.startsWith("https://")
      ? cleanedUrl
      : `https://${cleanedUrl}`;

  postUrl = new URL(normalizedUrl);
} catch {
  console.error("Invalid submitted Instagram URL:", rawUrl);

  return NextResponse.json(
    { success: false, message: "Invalid Instagram URL." },
    { status: 400 }
  );
}
const allowedHosts = [
  "instagram.com",
  "www.instagram.com",
  "m.instagram.com",
];

if (!allowedHosts.includes(postUrl.hostname.toLowerCase())) {
  return NextResponse.json(
    { success: false, message: "Only Instagram links are supported." },
    { status: 400 }
  );
}

const pattern = /^\/(p|reel|reels|tv)\/[A-Za-z0-9_-]+\/?$/i;

if (!pattern.test(postUrl.pathname)) {
  return NextResponse.json(
    { success: false, message: "Unsupported Instagram link format." },
    { status: 400 }
  );
}

postUrl.search = "";
postUrl.hash = "";

    const upstream = await fetch(
      "https://api.easydown.org/api/v1/platforms/instagram/parse",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url: postUrl.toString() }),
        cache: "no-store",
        signal: AbortSignal.timeout(30000),
      }
    );

    const result = await upstream.json();
    console.log("EasyDown response:", JSON.stringify(result, null, 2));

    if (!upstream.ok || result.status !== 200) {
      return NextResponse.json(
        {
          success: false,
          message: result.msg || "Unable to retrieve this Instagram media.",
        },
        { status: 502 }
      );
    }

    const media = result.data?.media;
    const videos = Array.isArray(media?.videos)
      ? media.videos
      : [];

    const safeVideos = videos
      .map((video: {
        url?: string;
        quality?: string;
        mimeType?: string;
        width?: number;
        height?: number;
      }) => ({
        url: safeMediaUrl(video.url),
        quality: video.quality || "Video",
        mimeType: video.mimeType || "video/mp4",
        width: video.width || 0,
        height: video.height || 0,
      }))
      .filter((video: { url: string | null }) => video.url);

    if (safeVideos.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "No supported downloadable video was returned.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Video retrieved successfully!",
      data: {
        title: media.title || "Instagram video",
        thumbnail: safeMediaUrl(media.thumbnail),
        videos: safeVideos,
      },
    });
  } catch (error) {
    console.error("Instagram API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Could not process this link. Please try again.",
      },
      { status: 500 }
    );
  }
}
