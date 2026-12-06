export default function Calendly() {
  return (
    <section
      id="calendly"
      aria-labelledby="calendly-heading"
      className="relative scroll-mt-4 overflow-hidden bg-white py-12 sm:py-16 md:py-20"
    >
      {/* Background Accents */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-red-100/60 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-red-100/60 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl px-3 sm:px-6 md:px-8">
        {/* Heading */}
        <div className="mx-auto mb-6 max-w-3xl text-center sm:mb-10">
          <h2
            id="calendly-heading"
            className="inline-flex rounded-full bg-red-50 px-4 py-2 text-xs font-semibold tracking-wide text-red-600 uppercase sm:text-sm"
          >
            Book Your Car Detail
          </h2>
        </div>

        {/* Calendly Container */}
        <div className="overflow-hidden rounded-2xl border border-red-100 bg-white shadow-sm sm:rounded-3xl">
          <iframe
            src="https://calendly.com/puri-business200/30min?hide_gdpr_banner=1"
            title="Book your car detail"
            loading="lazy"
            className="h-[680px] w-full border-0 sm:h-[750px] md:h-[800px] lg:h-[850px]"
          />
        </div>
      </div>
    </section>
  );
}
