"use client";
import { useState } from "react";
import Image from "next/image";
import {
  FaFacebookF,
  FaXTwitter,
  FaYoutube,
  FaInstagram,
  FaChevronUp,
  FaChevronDown,
  FaGooglePlay,
} from "react-icons/fa6";
import { TfiApple } from "react-icons/tfi";
import navData from "../../data/footer.json";
export default function Footer() {
  const [openDropdown, setOpenDropdown] = useState<number>(-1);

  const toggleDropdown = (index: number) => {
    setOpenDropdown(openDropdown === index ? -1 : index);
  };

  const sections = [
    {
      title: "Partners",
      links: ["Affiliate Program", "B2B Solutions"],
    },
    {
      title: "Trips",
      links: ["My Bookings", "Travel Alerts"],
    },
    {
      title: "International Sites",
      links: ["USA", "UK", "India", "España"],
    },
  ] as const;

  return (
    <footer className="bg-[#002147] text-white/90">
      <div className="mx-auto max-w-[1450px] px-4 py-12">
        {/* top grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 lg:gap-16">
          {/* link columns */}
          <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            {/* static groups */}
            {navData.map((section) => (
              <nav
                key={section.title}
                aria-label={section.title}
                className="space-y-3"
              >
                <h4 className="text-sm tracking-wide text-white/80 font-semibold uppercase mb-1">
                  {section.title}
                </h4>
                <ul className="text-[15px] leading-7 text-white/80">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            {/* collapsible groups on mobile, static lists on md+ */}
            <div className="col-span-full border-t border-white/10 pt-6 md:hidden" />
            <div className="md:col-span-3 space-y-4 md:space-y-0 md:grid md:grid-cols-3 md:gap-10 lg:gap-12">
              {sections.map((sec, idx) => (
                <div key={sec.title}>
                  {/* mobile accordion header */}
                  <button
                    onClick={() => toggleDropdown(idx)}
                    aria-expanded={openDropdown === idx}
                    className="w-full md:hidden flex items-center justify-between py-2 text-[15px] font-medium text-white/90"
                  >
                    <span>{sec.title}</span>
                    {openDropdown === idx ? (
                      <FaChevronUp className="shrink-0" size={14} />
                    ) : (
                      <FaChevronDown className="shrink-0" size={14} />
                    )}
                  </button>

                  {/* list (always visible on md+) */}
                  <ul
                    className={[
                      "pl-1 space-y-2 text-[15px] leading-7 text-white/80",
                      openDropdown === idx ? "block" : "hidden",
                      "md:block md:pl-0",
                    ].join(" ")}
                  >
                    <li className="hidden md:block text-sm tracking-wide text-white/80 font-semibold uppercase mb-1">
                      {sec.title}
                    </li>
                    {sec.links.map((link) => (
                      <li key={link}>
                        <a
                          href="#"
                          className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded"
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* right card */}
          <aside className="md:col-span-2 hidden md:block">
            <div className="rounded-2xl bg-white text-neutral-800 shadow-sm p-6 lg:p-7">
              {/* Social */}
              <div className="mb-6">
                <h4 className="text-sm tracking-wide font-semibold text-neutral-700 uppercase mb-3">
                  Contact us
                </h4>
                <div className="flex gap-3">
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full flex items-center justify-center bg-[#3b5998] text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b5998]/50"
                    aria-label="Facebook"
                  >
                    <FaFacebookF size={16} />
                  </a>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full flex items-center justify-center bg-black text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/40"
                    aria-label="X (Twitter)"
                  >
                    <FaXTwitter size={16} />
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full flex items-center justify-center bg-[#FF0000] text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40"
                    aria-label="YouTube"
                  >
                    <FaYoutube size={18} />
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full flex items-center justify-center bg-[#E1306C] text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500/40"
                    aria-label="Instagram"
                  >
                    <FaInstagram size={18} />
                  </a>
                </div>
              </div>

              {/* Certification */}
              <div className="mb-6">
                <h4 className="text-sm tracking-wide font-semibold text-neutral-700 uppercase mb-3">
                  Certifications
                </h4>
                <div className="relative w-12 h-12">
                  <Image
                    src="/images/pci-2.png"
                    alt="PCI Certification"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              {/* App buttons */}
              <div>
                <h4 className="text-sm tracking-wide font-semibold text-neutral-700 uppercase mb-3">
                  Get the app
                </h4>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://play.google.com/store/apps/details?id=com.example.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-neutral-200 px-4 py-2.5 text-[15px] font-medium hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400/50"
                  >
                    <FaGooglePlay size={18} />
                    Google Play
                  </a>
                  <a
                    href="https://apps.apple.com/app/example-app/id1234567890"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-neutral-200 px-4 py-2.5 text-[15px] font-medium hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400/50"
                  >
                    <TfiApple size={18} />
                    App Store
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* bottom bar */}
        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs md:text-sm text-white/60 leading-relaxed">
          <p>
            Compare and book cheap flight tickets from anywhere, to everywhere
          </p>
          <p className="mt-1">&copy; Ltd 2002 - 2025</p>
        </div>
      </div>
    </footer>
  );
}
