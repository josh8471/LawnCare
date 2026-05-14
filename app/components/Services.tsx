const services = [
  {
    icon: "grass",
    title: "Lawn Maintenance",
    desc: "Mowing, edging, trimming & blowing. We ensure your lawn looks sharp and tidy every single visit.",
  },
  {
    icon: "cleaning_services",
    title: "Yard Cleanups",
    desc: "Seasonal cleanups, leaf removal, debris removal & more. Refresh your outdoor space instantly.",
  },
  {
    icon: "park",
    title: "Hedge & Bush Trimming",
    desc: "Precision shaping to keep your shrubs and hedges neat, healthy, and aesthetically pleasing.",
  },
  {
    icon: "pest_control_rodent",
    title: "Weed Control",
    desc: "Targeted treatments to keep invasive weeds away and maintain your lawn's uniform appearance.",
  },
  {
    icon: "compost",
    title: "Fertilization",
    desc: "Deep nourishment for a thick, vibrant green look that makes your yard the envy of the neighborhood.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <h2 className="font-[family-name:var(--font-montserrat)] text-3xl md:text-4xl font-bold text-[#012d1d] mb-4">
            Our Professional Services
          </h2>
          <div className="h-1.5 w-24 bg-[#006c48] mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((s) => (
            <div
              key={s.title}
              className="bg-white p-8 rounded-xl border border-[#dde4e6] shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-[#92f7c3] text-[#00734d] rounded-full flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-3xl">{s.icon}</span>
              </div>
              <h3 className="font-[family-name:var(--font-montserrat)] text-2xl font-semibold text-[#012d1d] mb-3">
                {s.title}
              </h3>
              <p className="text-[#414844] font-[family-name:var(--font-work-sans)] text-base leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}

          {/* CTA Card */}
          <div className="bg-[#012d1d] text-white p-8 rounded-xl flex flex-col justify-center items-center text-center">
            <span className="material-symbols-outlined text-[#92f7c3] mb-4" style={{ fontSize: "3rem" }}>
              calendar_month
            </span>
            <h3 className="font-[family-name:var(--font-montserrat)] text-2xl font-semibold mb-4">
              Ready to Transform Your Yard?
            </h3>
            <a
              href="#contact"
              className="bg-[#006c48] text-white w-full py-4 rounded-lg font-[family-name:var(--font-work-sans)] text-sm font-bold hover:bg-[#92f7c3] hover:text-[#002113] transition-all text-center"
            >
              Get Started Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
