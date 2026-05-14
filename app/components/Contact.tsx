"use client";

import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="py-24 bg-[#e8eff1]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="bg-white rounded-3xl overflow-hidden shadow-xl flex flex-col md:flex-row">
          {/* Left — Info */}
          <div className="md:w-1/2 p-12 lg:p-20 bg-[#012d1d] text-white">
            <h2 className="font-[family-name:var(--font-montserrat)] text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Let&apos;s Get Your Lawn Ready for the Season.
            </h2>
            <p className="text-[#86af99] font-[family-name:var(--font-work-sans)] text-lg leading-relaxed mb-12">
              Contact us today for a completely free, no-obligation estimate for your residential or commercial property.
            </p>

            <div className="flex items-center gap-6 mb-8">
              <div className="w-14 h-14 bg-[#92f7c3] text-[#00734d] rounded-full flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-2xl">call</span>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-[#86af99] font-[family-name:var(--font-work-sans)]">
                  Call or Text
                </p>
                <a
                  href="tel:9512548897"
                  className="font-[family-name:var(--font-montserrat)] text-2xl font-semibold hover:text-[#92f7c3] transition-colors"
                >
                  951-254-8897
                </a>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-[#92f7c3] text-[#00734d] rounded-full flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-2xl">location_on</span>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-[#86af99] font-[family-name:var(--font-work-sans)]">
                  Serving
                </p>
                <p className="font-[family-name:var(--font-montserrat)] text-2xl font-semibold">
                  Corona &amp; Inland Empire
                </p>
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div className="md:w-1/2 p-12 lg:p-20">
            {sent ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="w-20 h-20 bg-[#92f7c3] rounded-full flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-[#006c48] text-4xl">check_circle</span>
                </div>
                <h3 className="font-[family-name:var(--font-montserrat)] text-3xl font-bold text-[#012d1d] mb-3">
                  Request Sent!
                </h3>
                <p className="text-[#414844] font-[family-name:var(--font-work-sans)] text-lg">
                  We&apos;ll get back to you shortly with your free estimate.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="font-[family-name:var(--font-montserrat)] text-3xl font-bold text-[#012d1d] mb-8">
                  Free Estimate Request
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold font-[family-name:var(--font-work-sans)] text-[#414844] mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Smith"
                      className="w-full bg-[#f4fafd] border border-[#c1c8c2] rounded-lg p-3 focus:ring-2 focus:ring-[#006c48] focus:border-[#006c48] outline-none transition-all font-[family-name:var(--font-work-sans)]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold font-[family-name:var(--font-work-sans)] text-[#414844] mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="(951) 000-0000"
                      className="w-full bg-[#f4fafd] border border-[#c1c8c2] rounded-lg p-3 focus:ring-2 focus:ring-[#006c48] focus:border-[#006c48] outline-none transition-all font-[family-name:var(--font-work-sans)]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold font-[family-name:var(--font-work-sans)] text-[#414844] mb-2">
                    Service Needed
                  </label>
                  <select className="w-full bg-[#f4fafd] border border-[#c1c8c2] rounded-lg p-3 focus:ring-2 focus:ring-[#006c48] focus:border-[#006c48] outline-none transition-all font-[family-name:var(--font-work-sans)] text-[#161d1f]">
                    <option>Lawn Maintenance</option>
                    <option>Yard Cleanup</option>
                    <option>Hedge & Bush Trimming</option>
                    <option>Weed Control</option>
                    <option>Fertilization</option>
                    <option>Other Service</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold font-[family-name:var(--font-work-sans)] text-[#414844] mb-2">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your yard and what you need..."
                    className="w-full bg-[#f4fafd] border border-[#c1c8c2] rounded-lg p-3 focus:ring-2 focus:ring-[#006c48] focus:border-[#006c48] outline-none transition-all resize-none font-[family-name:var(--font-work-sans)]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#012d1d] text-white py-4 rounded-lg font-[family-name:var(--font-montserrat)] text-xl font-semibold hover:bg-[#006c48] transition-all shadow-md"
                >
                  Send Request
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
