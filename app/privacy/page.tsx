
export default function PrivacyPage() {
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
            Privacy <span className="text-purple-500">Policy</span>
          </h1>

          <p className="mt-5 text-sm text-gray-500">
            Last updated: December 2026
          </p>

          <p className="mt-8 text-lg leading-8 text-gray-300">
            This Privacy Policy explains how InstaDown handles information
            when you visit and use our website.
          </p>
        </div>

        <section className="mt-12 space-y-9 text-sm leading-8 text-gray-400">

          <div>
            <h2 className="mb-3 text-xl font-bold text-white">
              1. Information we collect
            </h2>
            <p>
              When you use InstaDown, you may submit an Instagram video URL
              for processing. The URL is sent to our server and may be
              transmitted to our third-party media retrieval provider to
              process your request.
            </p>
            <p className="mt-3">
              Our hosting provider and service providers may also process
              technical information such as IP addresses, browser details,
              device information and server logs for security and operation.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-white">
              2. How we use information
            </h2>
            <p>
              Information may be used to process submitted links, provide
              video previews and downloads, maintain website security,
              troubleshoot errors and improve our service.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-white">
              3. Third-party services
            </h2>
            <p>
              InstaDown uses third-party infrastructure and a media
              retrieval provider. These services may process information
              according to their own privacy policies and terms.
            </p>
            <p className="mt-3">
              If advertising or analytics services are introduced, those
              providers may use cookies or similar technologies according
              to their own policies and applicable consent requirements.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-white">
              4. Cookies
            </h2>
            <p>
              Our website may use essential technologies needed for its
              operation. Additional analytics or advertising cookies may
              be introduced in the future. Where required by law, we will
              request consent before using non-essential cookies.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-white">
              5. Data retention
            </h2>
            <p>
              Submitted URLs and technical logs may be processed or retained
              temporarily by our infrastructure or service providers.
              Retention periods depend on operational, security and legal
              requirements.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-white">
              6. Your privacy rights
            </h2>
            <p>
              Depending on your location, you may have rights to access,
              correct, delete or restrict the processing of your personal
              information. If you are in the European Economic Area, GDPR
              rights may apply.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-white">
              7. Children's privacy
            </h2>
            <p>
              InstaDown is not intended to knowingly collect personal
              information from children in violation of applicable law.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-white">
              8. Changes to this policy
            </h2>
            <p>
              We may update this Privacy Policy when our services or legal
              obligations change. The latest version will be published on
              this page.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-white">
              9. Contact
            </h2>
            <p>
              For privacy-related questions, please use our Contact page.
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
