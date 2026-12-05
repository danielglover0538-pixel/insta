
export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#080811] px-6 py-16 text-white">
      <div className="mx-auto max-w-4xl">

        <a href="/" className="text-sm text-purple-400 hover:text-purple-300">
          ← Back to InstaDown
        </a>

        <div className="mt-16">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-purple-400">
            About us
          </p>

          <h1 className="mt-4 text-4xl font-black md:text-5xl">
            About <span className="text-purple-500">InstaDown</span>
          </h1>

          <p className="mt-8 text-lg leading-8 text-gray-300">
            InstaDown is a simple online tool designed to help people retrieve
            and download Instagram video content using a video link.
          </p>
        </div>

        <section className="mt-12 space-y-8 text-sm leading-8 text-gray-400">

          <div>
            <h2 className="mb-3 text-xl font-bold text-white">
              Our purpose
            </h2>
            <p>
              We aim to provide a straightforward experience. Users can paste
              a supported Instagram video or Reel URL, retrieve available
              video information, preview the result and download the video
              when retrieval is successful.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-white">
              How InstaDown works
            </h2>
            <p>
              InstaDown processes submitted links through a third-party media
              retrieval provider. If supported video information is returned,
              our website displays a preview and provides a download option.
              Availability may depend on the link, the provider and changes
              to Instagram.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-white">
              Respect creators
            </h2>
            <p>
              InstaDown is intended for content that users own or have
              permission to download. Users are responsible for respecting
              copyright, creator rights, privacy and applicable platform
              rules.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-white">
              Independent service
            </h2>
            <p>
              InstaDown is an independent project. It is not affiliated with,
              endorsed by or officially connected to Instagram or Meta.
            </p>
          </div>

        </section>

        <div className="mt-16 border-t border-white/10 pt-8 text-sm text-gray-500">
          © {new Date().getFullYear()} InstaDown. All rights reserved.
        </div>

      </div>
    </main>
  );
}
