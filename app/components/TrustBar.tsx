const items = [
  {
    icon: "verified_user",
    title: "Fully Insured & Reliable",
    desc: "Professional coverage for your peace of mind",
  },
  {
    icon: "handshake",
    title: "Local & Trusted",
    desc: "Serving our community for years",
  },
  {
    icon: "eco",
    title: "Care For Your Yard",
    desc: "Meticulous attention like it's our own",
  },
];

export default function TrustBar() {
  return (
    <section className="bg-[#012d1d] py-8 text-white">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 flex flex-wrap justify-center md:justify-between items-center gap-8">
        {items.map((item) => (
          <div key={item.title} className="flex items-center gap-4">
            <span
              className="material-symbols-outlined text-[#92f7c3] text-4xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              {item.icon}
            </span>
            <div>
              <p className="font-[family-name:var(--font-work-sans)] text-sm font-bold uppercase tracking-tight">
                {item.title}
              </p>
              <p className="text-[#86af99] text-sm">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
