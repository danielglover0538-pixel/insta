
"use client";

import { useState } from "react";

type Media = {
  title: string;
  thumbnail: string | null;
  videos: {
    url: string;
    quality: string;
    mimeType: string;
    width: number;
    height: number;
  }[];
};

export default function Home() {
  const [url, setUrl] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [media, setMedia] = useState<Media | null>(null);

  async function handleDownload() {
    setLoading(true);
    setMedia(null);
    setMessage("");

    try {
      console.log("URL being submitted:", url);
      const response = await fetch("/api/validate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setMessage(data.message || "Unable to retrieve video.");
        return;
      }

      setMedia(data.data);
      setMessage(data.message);
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#080811] text-white">

      {/* Background effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-purple-700/20 blur-[120px]" />
        <div className="absolute -right-40 top-40 h-96 w-96 rounded-full bg-fuchsia-600/10 blur-[120px]" />
      </div>

      {/* Navigation */}
     
{/* Navigation */}
<nav className="relative z-10 mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-6 py-6 md:px-10">

  <a href="/" className="text-2xl font-black tracking-tight">
    Insta<span className="text-purple-500">Down</span>
    <span className="ml-2 rounded-md border border-purple-500/30 bg-purple-500/10 px-2 py-1 text-[9px] font-bold uppercase tracking-widest text-purple-300">
      Beta
    </span>
  </a>

  <div className="flex flex-wrap items-center gap-5 text-sm text-gray-400">
    <a href="/about" className="transition hover:text-purple-400">About</a>
    <a href="/privacy" className="transition hover:text-purple-400">Privacy</a>
    <a href="/terms" className="transition hover:text-purple-400">Terms</a>
    <a href="/contact" className="transition hover:text-purple-400">Contact</a>
  </div>

</nav>


      {/* Hero */}
      <section className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-5 pb-24 pt-20 text-center md:pt-28">

        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-xs font-semibold tracking-wide text-purple-300">
          <span>✦</span>
          SIMPLE VIDEO DOWNLOADER
        </div>

        <h1 className="max-w-4xl text-4xl font-black leading-[1.12] tracking-tight sm:text-5xl md:text-7xl">
          Save your favourite
          <span className="mt-2 block bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
            Instagram videos.
          </span>
        </h1>

        <p className="mt-7 max-w-xl text-base leading-7 text-gray-400 md:text-lg">
          Paste an Instagram Reel or video link and get your video ready to download in seconds.
        </p>

        {/* Downloader */}
        <div className="mt-12 w-full max-w-2xl rounded-3xl border border-white/10 bg-white/[0.04] p-3 shadow-2xl shadow-purple-950/30 backdrop-blur-xl">

          <div className="flex items-center gap-3 px-3 pb-2 pt-2 text-left">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-500/15 text-lg text-purple-300">
              ↗
            </div>

            <div>
              <p className="text-sm font-bold">Instagram link</p>
              <p className="text-xs text-gray-500">Paste your video URL below</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="url"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                setMedia(null);
                setMessage("");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && url.trim() && !loading) {
                  handleDownload();
                }
              }}
              placeholder="https://www.instagram.com/reel/..."
              className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#0b0b15] px-5 py-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/10"
            />

            <button
              onClick={handleDownload}
              disabled={loading || !url.trim()}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-8 py-4 font-bold shadow-lg shadow-purple-900/30 transition hover:scale-[1.02] hover:from-purple-500 hover:to-fuchsia-500 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Processing
                </>
              ) : (
                <>
                  Get video
                  <span>→</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 px-2 pb-2 pt-4 text-xs text-gray-500">
            <span>✓ No Instagram login required</span>
            <span>✓ MP4 downloads</span>
          </div>
        </div>

        {/* Status message */}
        {message && (
          <div className="mt-6 w-full max-w-2xl rounded-xl border border-purple-500/20 bg-purple-500/10 px-5 py-4 text-sm text-purple-200">
            {message}
          </div>
        )}

        {/* Video result */}
        {media?.videos?.[0] && (
          <div className="mt-10 w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-[#11111d] text-left shadow-2xl shadow-black/30">

            <div className="flex items-center gap-3 border-b border-white/10 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500/10 text-lg text-green-400">
                ✓
              </div>

              <div>
                <h2 className="font-bold">Your video is ready</h2>
                <p className="text-xs text-gray-500">Video retrieved successfully</p>
              </div>

              <span className="ml-auto rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs text-green-400">
                Ready
              </span>
            </div>

            <div className="p-5">
              <video
                controls
                playsInline
                preload="metadata"
                poster={media.thumbnail || undefined}
                src={media.videos[0].url}
                className="aspect-video w-full rounded-2xl bg-black"
              />

              <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div className="min-w-0">
                  <h3 className="truncate font-bold">
                    {media.title || "Instagram video"}
                  </h3>

                  <p className="mt-1 text-sm text-gray-400">
                    {media.videos[0].quality} · MP4
                  </p>

                  {media.videos[0].width > 0 && (
                    <p className="mt-1 text-xs text-gray-500">
                      {media.videos[0].width} × {media.videos[0].height}
                    </p>
                  )}
                </div>

                <a
                  href={`/api/download?url=${encodeURIComponent(media.videos[0].url)}`}
                  className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-7 py-4 text-sm font-bold transition hover:brightness-110"
                >
                  <span>↓</span>
                  Download MP4
                </a>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Features */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 pb-24">

        
{/* How it works */}
<section className="relative z-10 mx-auto max-w-6xl px-6 pb-24">

  <div className="mb-14 text-center">
    <p className="text-xs font-bold uppercase tracking-[0.25em] text-purple-400">
      Simple process
    </p>

    <h2 className="mt-4 text-3xl font-black tracking-tight md:text-4xl">
      How to download Instagram videos
    </h2>

    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
      Saving an Instagram video with InstaDown is simple. Follow these three
      steps to retrieve, preview and download a video using its link.
    </p>
  </div>

  <div className="grid gap-6 md:grid-cols-3">

    {[
      {
        number: "01",
        icon: "↗",
        title: "Copy the Instagram video link",
        description:
          "First, open Instagram and find the Reel or video you want to save. Tap the share button or the three-dot menu on the post, then select the option to copy its link. Make sure you have permission to download and use the content before continuing.",
      },
      {
        number: "02",
        icon: "⌕",
        title: "Paste the link into InstaDown",
        description:
          "Return to the InstaDown website and locate the download box at the top of the homepage. Paste the copied Instagram URL into the input field and click the Get video button. Our service will send the link to the media retrieval provider and attempt to retrieve the available video information.",
      },
      {
        number: "03",
        icon: "↓",
        title: "Preview and download your video",
        description:
          "Once the video has been successfully retrieved, a preview will appear on the page. You can play the video to check that it is the correct one before proceeding. When you are satisfied, click the Download MP4 button to save the available video file to your device.",
      },
    ].map((item) => (
      <div
        key={item.number}
        className="group rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition hover:-translate-y-1 hover:border-purple-500/30 hover:bg-purple-500/[0.04]"
      >
        <div className="flex items-center justify-between">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-500/15 text-3xl text-purple-300">
            {item.icon}
          </div>

          <span className="text-sm font-bold tracking-widest text-purple-400">
            STEP {item.number}
          </span>
        </div>

        <h3 className="mt-8 text-xl font-bold leading-snug">
          {item.title}
        </h3>

        <p className="mt-5 text-sm leading-8 text-gray-400">
          {item.description}
        </p>
      </div>
    ))}

  </div>

  <div className="mt-10 rounded-2xl border border-purple-500/20 bg-purple-500/[0.06] p-6">
    <h3 className="font-bold text-purple-300">
      Important information
    </h3>
    <p className="mt-3 text-sm leading-7 text-gray-400">
      InstaDown is intended for downloading content that you own or have
      permission to save. Respect creators' rights, Instagram's terms and
      applicable copyright laws. Private or restricted content is not
      supported.
    </p>
  </div>

</section>

        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              number: "01",
              icon: "↗",
              title: "Copy the link",
              description: "Copy the link of an Instagram video or Reel you have permission to save.",
            },
            {
              number: "02",
              icon: "⌕",
              title: "Paste the link",
              description: "Enter the Instagram URL into the downloader above.",
            },
            {
              number: "03",
              icon: "↓",
              title: "Download your video",
              description: "Preview the retrieved video and download the MP4.",
            },
          ].map((item) => (
            <div
              key={item.number}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:-translate-y-1 hover:border-purple-500/30 hover:bg-purple-500/[0.04]"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/15 text-2xl text-purple-300">
                  {item.icon}
                </div>

                <span className="text-sm font-bold text-purple-400">
                  {item.number}
                </span>
              </div>

              <h3 className="mt-7 text-lg font-bold">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
     
{/* Footer */}
<footer className="relative z-10 border-t border-white/10 bg-black/20 px-6 py-10">

  <div className="mx-auto max-w-6xl">

    <div className="flex flex-col justify-between gap-8 md:flex-row">

      <div>
        <a href="/" className="text-2xl font-black">
          Insta<span className="text-purple-500">Down</span>
        </a>

        <p className="mt-3 max-w-xs text-sm leading-6 text-gray-500">
          A simple Instagram video downloader.
        </p>
      </div>

      <div>
        <h3 className="font-bold">Quick links</h3>

        <div className="mt-4 flex flex-col gap-3 text-sm text-gray-400">
          <a href="/about" className="hover:text-purple-400">About Us</a>
          <a href="/privacy" className="hover:text-purple-400">Privacy Policy</a>
          <a href="/terms" className="hover:text-purple-400">Terms of Service</a>
          <a href="/contact" className="hover:text-purple-400">Contact Us</a>
        </div>
      </div>

      <div>
        <h3 className="font-bold">Contact</h3>
        <a
          href="mailto:freemanadzoyi212@gmail.com"
          className="mt-4 block text-sm text-gray-400 hover:text-purple-400"
        >
          freemanadzoyi212@gmail.com
        </a>
      </div>

    </div>

    <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs leading-6 text-gray-500">
      <p>
        InstaDown is an independent service and is not affiliated with Instagram or Meta.
      </p>
      <p className="mt-2">
        © 2026 InstaDown. All rights reserved.
      </p>
    </div>

  </div>
</footer>


    </main>
  );
}
