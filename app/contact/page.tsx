
export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#080811] px-6 py-16 text-white">
      <div className="mx-auto max-w-4xl">

        <a href="/" className="text-sm text-purple-400 hover:text-purple-300">
          ← Back to InstaDown
        </a>

        <div className="mt-16">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-purple-400">
            Get in touch
          </p>

          <h1 className="mt-4 text-4xl font-black md:text-5xl">
            Contact <span className="text-purple-500">Us</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-300">
            Have a question, encountered a problem or want to share
            feedback about InstaDown? We'd love to hear from you.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-500/15 text-2xl text-purple-300">
              ✉
            </div>

            <h2 className="mt-7 text-xl font-bold">
              Email support
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-400">
              Contact us directly by email for general questions,
              technical problems, feedback or privacy enquiries.
            </p>

            <a
              href="mailto:freemanadzoyi212@gmail.com"
              className="mt-6 inline-block break-all text-sm font-semibold text-purple-400 hover:text-purple-300"
            >
              freemanadzoyi212@gmail.com
            </a>

            <a
              href="mailto:freemanadzoyi212@gmail.com"
              className="mt-6 block rounded-xl bg-purple-600 px-5 py-3 text-center font-bold transition hover:bg-purple-500"
            >
              Send us an email →
            </a>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-500/15 text-2xl text-purple-300">
              ?
            </div>

            <h2 className="mt-7 text-xl font-bold">
              Need help?
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-400">
              When reporting a problem, please describe what happened
              and include any relevant error message. Do not send
              passwords or sensitive account information.
            </p>

            <p className="mt-6 text-sm leading-7 text-gray-400">
              We also welcome feedback and suggestions that could
              make InstaDown better.
            </p>
          </div>

        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-7">
          <h2 className="text-lg font-bold">
            Business and other enquiries
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-400">
            For partnership proposals, business enquiries, copyright
            concerns or other legal matters, please contact us using
            the email address above.
          </p>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8 text-sm text-gray-500">
          © {new Date().getFullYear()} InstaDown. All rights reserved.
        </div>

      </div>
    </main>
  );
}
