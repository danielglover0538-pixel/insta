
import { NextRequest, NextResponse } from "next/server";

function isAllowedMediaUrl(value: string): URL | null {
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();

    const allowed =
      host === "fbcdn.net" ||
      host.endsWith(".fbcdn.net") ||
      host === "cdninstagram.com" ||
      host.endsWith(".cdninstagram.com");

    if (url.protocol !== "https:" || !allowed) return null;

    return url;
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  const rawUrl = request.nextUrl.searchParams.get("url");

  if (!rawUrl) {
    return NextResponse.json(
      { message: "Missing video URL." },
      { status: 400 }
    );
  }

  let mediaUrl = isAllowedMediaUrl(rawUrl);

  if (!mediaUrl) {
    return NextResponse.json(
      { message: "Unsupported media URL." },
      { status: 400 }
    );
  }

  try {
    let upstream: Response | null = null;

    // Follow only a limited number of redirects to trusted media hosts.
    for (let attempt = 0; attempt < 4; attempt++) {
      upstream = await fetch(mediaUrl, {
        redirect: "manual",
        cache: "no-store",
        signal: AbortSignal.timeout(60000),
      });

      if ([301, 302, 303, 307, 308].includes(upstream.status)) {
        const location = upstream.headers.get("location");

        if (!location) {
          return NextResponse.json(
            { message: "Invalid media redirect." },
            { status: 502 }
          );
        }

        const nextUrl = new URL(location, mediaUrl);
        const checkedUrl = isAllowedMediaUrl(nextUrl.toString());

        if (!checkedUrl) {
          return NextResponse.json(
            { message: "Media redirect was not allowed." },
            { status: 502 }
          );
        }

        mediaUrl = checkedUrl;
        continue;
      }

      break;
    }

    if (!upstream || !upstream.ok || !upstream.body) {
      return NextResponse.json(
        { message: "Unable to retrieve the video." },
        { status: 502 }
      );
    }

    const contentType = upstream.headers.get("content-type") || "";

    if (!contentType.toLowerCase().startsWith("video/")) {
      return NextResponse.json(
        { message: "The returned file is not a video." },
        { status: 415 }
      );
    }

    const contentLength = Number(
      upstream.headers.get("content-length") || 0
    );

    if (contentLength > 100 * 1024 * 1024) {
      return NextResponse.json(
        { message: "Video is too large to download." },
        { status: 413 }
      );
    }

    return new Response(upstream.body, {
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": 'attachment; filename="instagram-video.mp4"',
        "Cache-Control": "no-store",
        ...(contentLength > 0
          ? { "Content-Length": String(contentLength) }
          : {}),
      },
    });
  } catch (error) {
    console.error("Download error:", error);

    return NextResponse.json(
      { message: "Download failed. Please try again." },
      { status: 502 }
    );
  }
}
