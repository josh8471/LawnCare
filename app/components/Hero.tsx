export default function Hero() {
  return (
    <header className="relative hero-bg h-[600px] flex items-center">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 w-full">
        <div className="max-w-2xl bg-[#012d1d]/40 backdrop-blur-md p-10 rounded-xl border border-white/10">
          <p className="text-[#92f7c3] font-[family-name:var(--font-work-sans)] text-sm font-semibold uppercase tracking-widest mb-4">
            Quality Care. Beautiful Results.
          </p>
          <h1 className="font-[family-name:var(--font-montserrat)] text-5xl font-bold text-white leading-tight mb-6 tracking-tight">
            A Yard You&apos;ll Be Proud Of!
          </h1>
          <p className="text-[#ebf2f4] font-[family-name:var(--font-work-sans)] text-lg leading-relaxed mb-8">
            We take pride in every detail so you can enjoy a clean, healthy, and beautiful lawn all year long. Local service you can trust.
          </p>
          <div className="flex gap-4 flex-wrap">
            <a
              href="#contact"
              className="bg-[#92f7c3] text-[#002113] px-8 py-4 rounded-lg font-[family-name:var(--font-montserrat)] text-xl font-semibold hover:bg-white transition-all active:scale-95 shadow-lg"
            >
              Schedule Free Estimate
            </a>
            <a
              href="tel:9512548897"
              className="flex items-center gap-2 border-2 border-white text-white px-8 py-4 rounded-lg font-[family-name:var(--font-montserrat)] text-xl font-semibold hover:bg-white/10 transition-all"
            >
              <span className="material-symbols-outlined text-2xl">call</span>
              951-254-8897
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
