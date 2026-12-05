
export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#080811] px-6 py-16 text-white">
      <div className="mx-auto max-w-4xl">

        <a href="/" className="text-sm text-purple-400 hover:text-purple-300">
          ← Back to InstaDown
        </a>

        <div className="mt-16">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-purple-400">
            Legal information
          </p>

          <h1 className="mt-4 text-4xl font-black md:text-5xl">
            Terms of <span className="text-purple-500">Service</span>
          </h1>

          <p className="mt-5 text-sm text-gray-500">
            Last updated: December 2026
          </p>

          <p className="mt-8 text-lg leading-8 text-gray-300">
            By accessing or using InstaDown, you agree to these Terms of
            Service. Please read them carefully before using the website.
          </p>
        </div>

        <section className="mt-12 space-y-9 text-sm leading-8 text-gray-400">

          <div>
            <h2 className="mb-3 text-xl font-bold text-white">
              1. About InstaDown
            </h2>
            <p>
              InstaDown is an independent online service that allows users
              to submit supported Instagram video URLs for media retrieval,
              preview and downloading where available.
            </p>
            <p className="mt-3">
              InstaDown is not affiliated with, endorsed by or officially
              connected to Instagram or Meta.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-white">
              2. Acceptable use
            </h2>
            <p>
              You agree to use InstaDown only for lawful purposes. You must
              not use the service to violate copyright, privacy, intellectual
              property rights or applicable laws.
            </p>
            <p className="mt-3">
              You must not attempt to disrupt the website, overload its
              infrastructure, exploit vulnerabilities or interfere with
              other users' access.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-white">
              3. Content ownership and permissions
            </h2>
            <p>
              Users are responsible for ensuring that they own the content
              they download or have permission from the relevant rights
              holder.
            </p>
            <p className="mt-3">
              Downloading content does not transfer ownership or grant
              permission to reproduce, publish, distribute or commercially
              exploit that content.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-white">
              4. Third-party platforms
            </h2>
            <p>
              InstaDown relies on third-party services for certain media
              retrieval functions. We do not control Instagram or those
              providers and cannot guarantee that every submitted link
              will work.
            </p>
            <p className="mt-3">
              Users must also respect the terms and policies of the
              platforms whose content they access.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-white">
              5. Availability
            </h2>
            <p>
              We aim to keep InstaDown available, but we do not guarantee
              uninterrupted access, error-free operation or permanent
              availability of any particular feature.
            </p>
              <p className="mt-3">
              Features may be modified, suspended or discontinued when
              necessary.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-white">
              6. Disclaimer
            </h2>
            <p>
              The service is provided on an as-available basis. To the
              extent permitted by applicable law, we make no guarantees
              regarding the accuracy, availability or suitability of
              retrieved media.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-white">
              7. Limitation of liability
            </h2>
            <p>
              Nothing in these Terms excludes or limits liability where
              doing so would be unlawful. Subject to applicable law,
              InstaDown is not responsible for losses arising from
              misuse of the service, third-party platform changes or
              content that users choose to download.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-white">
              8. Changes to these terms
            </h2>
            <p>
              We may revise these Terms when our service or legal
              obligations change. Updated terms will be published
              on this page.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-white">
              9. Applicable law
            </h2>
            <p>
              These Terms are subject to applicable laws. Where required,
              mandatory consumer protection rights and other legal
              protections remain unaffected.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-white">
              10. Contact
            </h2>
            <p>
              If you have questions about these Terms, please contact us
              through our Contact page.
            </p>
            <a href="/contact" className="mt-2 inline-block text-purple-400 hover:text-purple-300">
              Contact InstaDown →
            </a>
          </div>

        </section>

        <div className="mt-16 border-t border-white/10 pt-8 text-sm text-gray-500">
          © {new Date().getFullYear()} InstaDown. All rights reserved.
        </div>

      </div>
    </main>
  );
}
