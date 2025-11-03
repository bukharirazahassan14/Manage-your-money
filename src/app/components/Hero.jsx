"use client";

import Image from "next/image";
import { useState } from "react";

export default function Hero() {
  const logos = [
    { gray: "/evvatoGray.svg", color: "/evvatoColor.svg", alt: "Evvato" },
    { gray: "/angularGray.svg", color: "/angularColor.svg", alt: "Angular" },
    { gray: "/magentoGray.svg", color: "/magentoColor.svg", alt: "Magento" },
    { gray: "/evvatoGray.svg", color: "/evvatoColor.svg", alt: "Evvato" },
    { gray: "/angularGray.svg", color: "/angularColor.svg", alt: "Angular" },
    { gray: "/magentoGray.svg", color: "/magentoColor.svg", alt: "Magento" },
  ];

  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 6;
  const totalPages = Math.ceil(logos.length / itemsPerPage);
  const start = currentPage * itemsPerPage;
  const visibleLogos = logos.slice(start, start + itemsPerPage);

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="relative overflow-hidden z-20 pt-16 pb-20 md:pt-24 bg-[#0b0f19] isolate">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            {/* Left Column */}
            <div className="w-full md:w-6/12 text-center md:text-left mb-12 md:mb-0">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-4 sm:mb-6 leading-tight">
                Manage your <span className="text-cyan-400">money</span> in one
                application
              </h1>
              <p className="text-gray-400 text-base sm:text-lg md:text-xl mb-8 max-w-xl md:max-w-none mx-auto md:mx-0">
                We offer you a new generation of mobile banking. Save, spend,
                and manage your money on the go.
              </p>

              {/* Download Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mt-6 justify-center md:justify-start">
                <a
                  href="/app-showcase-v3"
                  className="inline-flex items-center justify-center bg-black border border-gray-700 text-white font-semibold px-6 py-3 rounded-xl transition duration-300 text-base 
                    hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(52,211,235,0.4)]"
                >
                  <Image
                    src="/appstore-light-DrcKLkAh.svg"
                    alt="App Store"
                    width={124}
                    height={32}
                    className="mr-3"
                  />
                </a>

                <a
                  href="/app-showcase-v3"
                  className="inline-flex items-center justify-center bg-black border border-gray-700 text-white font-semibold px-6 py-3 rounded-xl transition duration-300 text-base
                    hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(52,211,235,0.4)]"
                >
                  <Image
                    src="/googleplay-light-nnypHo5Y.svg"
                    alt="Google Play"
                    width={139}
                    height={32}
                    className="mr-3"
                  />
                </a>
              </div>
            </div>

            {/* Right Column - Images */}
            <div className="relative w-full md:w-6/12 flex justify-center md:justify-end">
              <div className="relative w-full max-w-md sm:max-w-lg md:max-w-xl h-[380px] sm:h-[480px] md:h-[580px]">
                {/* Circles */}
                <div
                  className="hero-circle absolute rounded-full w-3 h-3 sm:w-4 sm:h-4 top-4 sm:top-10 right-4 sm:right-10 animate-circle shadow-lg"
                  style={{ backgroundColor: "#f8c074" }}
                ></div>
                <div
                  className="hero-circle absolute rounded-full w-4 h-4 sm:w-5 sm:h-5 top-12 sm:top-20 right-8 sm:right-20 animate-circle shadow-lg"
                  style={{ backgroundColor: "#f8c074", animationDelay: "1.5s" }}
                ></div>
                <div
                  className="hero-circle absolute rounded-full w-7 h-7 sm:w-10 sm:h-10 bottom-4 sm:bottom-8 left-6 sm:left-12 animate-circle shadow-lg"
                  style={{ backgroundColor: "#f8c074", animationDelay: "0.8s" }}
                ></div>

                {/* Image Layers */}
                <Image
                  src="/layer01-DmuPSCcp.png"
                  alt="Layer 01"
                  fill
                  style={{
                    objectFit: "contain",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    zIndex: 10,
                    position: "absolute",
                  }}
                  className="animate-layer01"
                />
                <Image
                  src="/layer05-Dkof7FAd.png"
                  alt="Layer 05"
                  fill
                  style={{
                    objectFit: "contain",
                    top: "1.5rem",
                    left: "0",
                    zIndex: 20,
                    position: "absolute",
                  }}
                  className="animate-float"
                />
                <Image
                  src="/layer06-FFFnD-vi.png"
                  alt="Layer 06"
                  fill
                  style={{
                    objectFit: "contain",
                    bottom: "0",
                    right: "0",
                    zIndex: 20,
                    position: "absolute",
                  }}
                  className="animate-float"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TECHNOLOGIES SECTION (Spaced Reduced) ===== */}
      <section
        className="
    bg-[#0b0f19]
    py-4 sm:py-6 /* Reduced vertical padding */
    z-30
    relative
    md:absolute md:left-0 md:right-0 md:-bottom-10
  "
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-6 text-center">
          <h2 className="text-white text-2xl sm:text-3xl font-bold mb-3 /* Reduced margin below heading */ tracking-tight">
            Fully integrated with
          </h2>

          {/* === Logo Grid === */}
          {/* Gap between logos: gap-6 sm:gap-8 (Unchanged, as this space is desirable) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 sm:gap-8 items-center justify-center">
            {visibleLogos.map((logo, index) => (
              <div
                key={index}
                className="relative group mx-auto w-[110px] h-[110px] sm:w-[140px] sm:h-[140px] md:w-[160px] md:h-[160px] flex items-center justify-center hover:scale-110 transition-transform duration-300"
              >
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#f8c074]/20 to-transparent opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300"></div>

                <Image
                  src={logo.gray}
                  alt={`${logo.alt} Gray`}
                  fill
                  className="object-contain transition-opacity duration-300 opacity-70 group-hover:opacity-0"
                />
                <Image
                  src={logo.color}
                  alt={`${logo.alt} Color`}
                  fill
                  className="object-contain transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                />
              </div>
            ))}
          </div>

          {/* === Dot Navigation === */}
          {totalPages > 1 && (
            <div className="flex justify-center mt-3 /* Reduced margin above dots */ space-x-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    i === currentPage
                      ? "bg-[#f8c074] scale-125"
                      : "bg-gray-600 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </section>

    </>
  );
}
