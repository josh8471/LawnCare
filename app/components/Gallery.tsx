"use client";

import BeforeAfterSlider from "./BeforeAfterSlider";

const projects = [
  { before: "/Images/before1.jpg", after: "/Images/after1.jpg" },
  { before: "/Images/before2.jpg", after: "/Images/after2.jpg" },
  { before: "/Images/before3.jpg", after: "/Images/after3.jpg" },
  { before: "/Images/before4.jpg", after: "/Images/after4.jpg" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-[#eef5f7]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <h2 className="font-[family-name:var(--font-montserrat)] text-3xl md:text-4xl font-bold text-[#012d1d] mb-4">
            Before &amp; After
          </h2>
          <div className="h-1.5 w-24 bg-[#006c48] mx-auto rounded-full mb-4" />
          <p className="text-[#414844] font-[family-name:var(--font-work-sans)] text-lg">
            Drag the handle to compare. Real yards, real results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <div
              key={i}
              className="bg-white rounded-xl overflow-hidden shadow-sm border border-[#dde4e6] hover:shadow-lg transition-all duration-300"
            >
              <BeforeAfterSlider before={p.before} after={p.after} index={i} />
              <div className="px-5 py-3 flex items-center justify-between">
                <p className="text-[#414844] font-[family-name:var(--font-work-sans)] text-sm font-semibold">
                  Yard Transformation #{i + 1}
                </p>
                <div className="flex items-center gap-1 text-[#006c48]">
                  <span className="material-symbols-outlined text-base">location_on</span>
                  <span className="text-xs font-[family-name:var(--font-work-sans)] font-semibold">Corona, CA</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-[#414844] text-sm mt-10 font-[family-name:var(--font-work-sans)]">
          Follow us on Instagram{" "}
          <a
            href="https://instagram.com/medinaslawncare2"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#006c48] hover:text-[#012d1d] font-semibold"
          >
            @medinaslawncare2
          </a>{" "}
          for more recent work.
        </p>
      </div>
    </section>
  );
}
