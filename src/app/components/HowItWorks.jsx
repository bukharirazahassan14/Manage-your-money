"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, CheckCircle } from "lucide-react";

const steps = [
  {
    id: 1,
    title: "Create Account",
    subtitle: "Step 1",
    image: "/01-ItrjGPUb.png",
    gradient: "from-[#96fbc4] to-[#dbf799]",
    glow: "bg-[#aafbb9]",
    color: "#aafbb9",
    points: [
      "Enter your email and create a password",
      "Check your inbox to find the confirmation email",
      "Follow the steps described in the email",
    ],
  },
  {
    id: 2,
    title: "Connect Account",
    subtitle: "Step 2",
    image: "/02-D0pet9fb.png",
    gradient: "from-[#f6d365] to-[#fda085]",
    glow: "bg-[#f8b97f]",
    color: "#f8b97f",
    points: [
      "Authorize in the application",
      "Fill out your application forms",
      "Upload a photo of your passport and TIN",
    ],
  },
  {
    id: 3,
    title: "Get the Card",
    subtitle: "Step 3",
    image: "/03-BzqplOLq.png",
    gradient: "from-[#667eea] to-[#764ba2]",
    glow: "bg-[#7c6ce8]",
    color: "#7c6ce8",
    points: [
      "Select your preferred delivery method",
      "Receive your card within 1–2 business days",
      "Start managing your finances instantly",
    ],
  },
];

export default function HowItWorks() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const step = steps[currentStep];

  const handlePrev = () => {
    setCurrentStep((prev) => (prev === 0 ? steps.length - 1 : prev - 1));
    setIsFlipped((prev) => !prev);
  };

  const handleNext = () => {
    setCurrentStep((prev) => (prev === steps.length - 1 ? 0 : prev + 1));
    setIsFlipped((prev) => !prev);
  };

  // ✅ CRITICAL FIX: If steps is empty OR step is undefined, render nothing (or a loader).
  // This confirms the component only runs if we have the necessary data object.
  if (steps.length === 0 || !step) {
      return null;
  } 

  return (
    <section
      id="howitworks"
      className="relative z-20 flex flex-col justify-center items-center bg-[#0b0f19] text-white px-6 py-12 lg:py-20 overflow-hidden"
    >
      <div className="flex flex-col lg:flex-row items-center justify-center gap-10 w-full max-w-6xl relative">
        {/* Decorative Gradient Glows - NOW SAFE TO RENDER */}
        <div
          className={`absolute top-20 left-0 w-24 h-24 rounded-full ${step.glow} blur-3xl opacity-40`}
        ></div>
        <div
          className={`absolute bottom-16 left-10 w-20 h-20 rounded-full ${step.glow} blur-3xl opacity-30`}
        ></div>
        <div
          className={`absolute top-1/3 right-0 w-28 h-28 rounded-full ${step.glow} blur-3xl opacity-40`}
        ></div>

        {/* Left Side - Image with Decorative Circles */}
        <div className="relative flex justify-center items-center w-full lg:w-1/2 transition-all duration-700">
          {/* Decorative Circles (flip position based on isFlipped) */}
          <div
            className={`absolute top-1/3 flex flex-col gap-4 z-0 transition-all duration-700 ${
              isFlipped ? "-right-10 items-end" : "-left-10 items-start"
            }`}
          >
            <div
              className="w-3 h-3 sm:w-4 sm:h-4 rounded-full shadow-md"
              style={{ backgroundColor: step.color }}
            ></div>
            <div
              className="w-5 h-5 sm:w-6 sm:h-6 rounded-full shadow-md opacity-80"
              style={{ backgroundColor: step.color }}
            ></div>
            <div
              className="w-2 h-2 sm:w-3 sm:h-3 rounded-full shadow-md opacity-60"
              style={{ backgroundColor: step.color }}
            ></div>
          </div>

          {/* Decorative Circle (flips side too) */}
          <div
            className={`absolute bottom-1/4 w-6 h-6 sm:w-8 sm:h-8 rounded-full shadow-md opacity-70 z-0 transition-all duration-700 ${
              isFlipped ? "-left-8" : "-right-8"
            }`}
            style={{ backgroundColor: step.color }}
          ></div>

          {/* Image Card */}
          <div
            className={`relative flex justify-center items-center rounded-3xl overflow-hidden bg-gradient-to-br ${step.gradient} p-6 transition-all duration-700 w-full`}
          >
            <Image
              src={step.image}
              alt={step.title}
              width={500}
              height={500}
              className="mx-auto w-[350px] md:w-[450px] object-contain relative z-10"
            />
          </div>
        </div>

        {/* Right Side - Text + Navigation */}
        <div className="flex flex-col justify-between w-full lg:w-1/2 text-center lg:text-left transition-all duration-700 pl-6 lg:pl-10">
          <div>
            <h3 className="text-cyan-400 text-lg font-semibold mb-2">
              {step.subtitle}
            </h3>
            <h2 className="text-3xl font-bold mb-6">{step.title}</h2>

            {/* Modern Icon List */}
            <ul className="space-y-4 text-gray-300">
              {step.points.map((point, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 justify-center lg:justify-start"
                >
                  <CheckCircle className="text-cyan-400 w-5 h-5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center lg:justify-start gap-6 mt-8">
            <button
              onClick={handlePrev}
              className="p-3 bg-cyan-500 hover:bg-cyan-400 rounded-full transition-all duration-300"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Dots */}
            <div className="flex gap-3">
              {steps.map((_, index) => (
                <span
                  key={index}
                  className={`h-3 w-3 rounded-full transition-all ${
                    index === currentStep ? "scale-110" : "opacity-40 scale-90"
                  }`}
                  style={{
                    backgroundColor:
                      index === currentStep ? step.color : "#555",
                  }}
                ></span>
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-3 bg-cyan-500 hover:bg-cyan-400 rounded-full transition-all duration-300"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}