"use client";

import { useState } from "react";
import Image from "next/image";

export default function Reviews() {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <section
      id="reviews"
      className="bg-[#0b0f19] py-20 lg:py-28 overflow-hidden"
    >
      <div className="container mx-auto px-6">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row py-4 pb-4 mb-12">
          <div className="md:w-1/2 mb-0">
            <h2 className="text-3xl md:text-4xl font-bold mb-0 max-w-[560px] text-white leading-snug">
              The main advantage of our app is the combination of{" "}
              <span className="text-yellow-400">simplicity</span> and{" "}
              <span className="text-yellow-400">functionality</span>
            </h2>
          </div>

          <div className="md:w-1/2 mb-0">
            <p className="text-gray-300 text-xl mt-0 md:mt-3 mb-0 leading-relaxed">
              Unlike other financial management tools that can be overwhelming
              with complicated features and confusing interfaces, our app
              provides a streamlined approach that is easy to use and
              understand. But simplicity should never compromise functionality.
            </p>
          </div>
        </div>

        {/* Video Card */}
        <div className="relative bg-gray-900 border border-white/10 p-2 sm:p-3 rounded-3xl h-[450px] sm:h-[800px] shadow-2xl shadow-black/50">
          <div className="relative rounded-[1.5rem] overflow-hidden h-full">
            {/* Overlay */}
            <span
              className="absolute top-0 left-0 w-full h-full z-10 opacity-80"
              style={{
                background:
                  "radial-gradient(circle, rgba(11, 15, 25, 0) 0%, rgb(8, 11, 18) 75%)",
              }}
            ></span>

            {/* Video Button */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 text-center">
              <button
                onClick={() => setShowVideo(true)}
                className="inline-flex items-center justify-center bg-white text-black rounded-full w-16 h-16 sm:w-20 sm:h-20 mb-2 sm:mb-4 hover:scale-110 transition-transform hover:shadow-[0_0_20px_rgba(52,211,235,0.8)]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  role="img"
                  className="w-7 h-7 sm:w-8 sm:h-8"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M7 6v12l10-6z"></path>
                </svg>
              </button>
              <div className="text-lg font-semibold mb-0 text-white">
                Watch video
              </div>
              <div className="text-sm text-gray-300 whitespace-nowrap">
                See how our app is different
              </div>
            </div>

            {/* Video Cover */}
            <Image
              src="/video-cover-CQKxFwLu.jpg"
              alt="Video cover"
              fill
              className="object-cover rounded-[1.5rem] opacity-75 block"
            />
          </div>

          {/* Video Modal */}
          {showVideo && (
            <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
              <div className="relative w-full max-w-4xl aspect-video">
                <iframe
                  src="https://www.youtube.com/embed/6AzbQhiX4tg?autoplay=1"
                  title="App demo video"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                  className="w-full h-full rounded-2xl"
                ></iframe>
                <button
                  onClick={() => setShowVideo(false)}
                  className="absolute -top-10 right-0 text-white text-3xl font-bold"
                >
                  ✕
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
