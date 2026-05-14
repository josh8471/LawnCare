export default function Footer() {
  return (
    <footer className="bg-[#012d1d] text-white">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-12 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <div className="font-[family-name:var(--font-montserrat)] text-2xl font-bold mb-2">
            Medina&apos;s Lawn Care
          </div>
          <p className="text-[#86af99] font-[family-name:var(--font-work-sans)] text-base max-w-xs leading-relaxed">
            Professional lawn care services providing precision and quality to every property we touch.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8 md:gap-12">
          {["Privacy Policy", "Terms of Service", "Contact Us"].map((l) => (
            <a
              key={l}
              href="#"
              className="font-[family-name:var(--font-work-sans)] text-sm font-semibold text-[#dde4e6] hover:text-[#92f7c3] transition-colors"
            >
              {l}
            </a>
          ))}
        </div>

        <div className="text-center md:text-right">
          <p className="font-[family-name:var(--font-work-sans)] text-base text-[#86af99] mb-1">
            951-254-8897
          </p>
          <p className="font-[family-name:var(--font-work-sans)] text-sm text-[#86af99]">
            © {new Date().getFullYear()} Medina&apos;s Lawn Care. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
