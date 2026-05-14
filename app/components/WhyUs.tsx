const reasons = [
  {
    title: "Reliable & On Time",
    desc: "We respect your schedule and show up when we say we will. No exceptions.",
  },
  {
    title: "Affordable Pricing",
    desc: "Premium service doesn't have to mean premium prices. Competitive rates for every neighbor.",
  },
  {
    title: "Attention to Detail",
    desc: "From crisp edging to spotless driveways, we don't leave until it's perfect.",
  },
  {
    title: "100% Satisfaction Guaranteed",
    desc: "We take pride in our work. If you're not happy, we'll make it right.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 bg-[#152b1c] text-white">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[500px]">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtZDE1X5S_vYAOQZX0avzJ8DiMETZw_0_R70VeWC2q5fIgoam_Yd4xUYa9jRKidjgQd345LVPZgQf_W57AE9EnZSbtrB_eF7_JY2iPrDDNJSV3EIBhG-RAPEM1zA8B8tXwNv0TVo4m41ARbo-eFDOF6ufN1OEDLYTztTkunEA-dU9C-WmeXcgT-fQ2F3gn4mYZD4SxnqACgJ80dLcJaAZdQOTQVf4kV-UbrFws6z_Upr2uNDFZuMf5CfEAF0eC9zqg9bPQba7qmJQ"
            alt="Quality lawn care work"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#012d1d]/20" />
        </div>

        <div>
          <h2 className="font-[family-name:var(--font-montserrat)] text-3xl md:text-4xl font-bold mb-8">
            Why Choose Medina&apos;s Lawn Care?
          </h2>
          <div className="space-y-6">
            {reasons.map((r) => (
              <div key={r.title} className="flex items-start gap-4">
                <span className="material-symbols-outlined text-[#92f7c3] text-3xl flex-shrink-0">
                  check_circle
                </span>
                <div>
                  <p className="font-[family-name:var(--font-montserrat)] text-xl font-semibold">
                    {r.title}
                  </p>
                  <p className="text-[#93ad98] mt-1 font-[family-name:var(--font-work-sans)] leading-relaxed">
                    {r.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
