"use client";
import { useState } from "react";
import Image from "next/image";
import { Linkedin, Twitter, Github, ChevronDown } from "lucide-react";

const teamMembers = [
  {
    name: "Sarah Chen",
    role: "CEO & Founder",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
  },
  {
    name: "Michael Rodriguez",
    role: "CTO",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  },
  {
    name: "Emily Watson",
    role: "Head of Design",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
  },
  {
    name: "David Kim",
    role: "Lead Engineer",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
  },
];

// ✅ FAQ Data (no dependency)
const faqs = [
  {
    question: "Do I need to know how to code?",
    answer:
      "Not at all! Our platform is designed for everyone, from complete beginners to experienced developers. The visual drag-and-drop interface makes it easy to build professional websites without writing any code.",
  },
  {
    question: "Can I use it for commercial projects?",
    answer:
      "Yes! All our plans include commercial usage rights. You can build and sell websites for clients, create your business website, or develop commercial web applications.",
  },
  {
    question: "Can I use it for multiple projects?",
    answer:
      "Absolutely. Depending on your plan, you can create multiple websites. Our Professional and Enterprise plans offer unlimited projects.",
  },
  {
    question: "Can I use this to create and sell a product?",
    answer:
      "Yes, you can build and sell digital products, SaaS applications, e-commerce stores, and more. Our platform supports all types of commercial endeavors.",
  },
  {
    question: "What is your refund policy?",
    answer:
      "We offer a 30-day money-back guarantee. If you're not satisfied with our platform within the first 30 days, we'll provide a full refund, no questions asked.",
  },
];

export default function Contact() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <>
      {/* --- Team Section --- */}
      <section
        id="contact"
        className="relative overflow-hidden bg-[#0b0f19] text-white py-24 md:py-32 -mt-20"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0f19] via-[#151b33]/30 to-[#0b0f19]" />

        <div className="container mx-auto px-4 relative z-10">
          {/* --- Section Header --- */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-4xl lg:text-5xl font-bold mb-6 animate-fade-in-up">
              Meet the <span className="text-yellow-400">Experts</span> Behind
              Our Success
            </h2>
            <p className="text-lg md:text-xl text-gray-400 animate-fade-in-up delay-100">
              A passionate team of creators, engineers, and dreamers building
              digital excellence.
            </p>
          </div>

          {/* --- Team Grid --- */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="group transform transition-all duration-500 hover:scale-[1.03]"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative overflow-hidden rounded-2xl mb-4">
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

                  <Image
                    src={member.image}
                    alt={member.name}
                    width={400}
                    height={320}
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110 rounded-2xl"
                  />

                  {/* Social Links */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20">
                    <div className="flex gap-3 justify-center">
                      <a
                        href="#"
                        className="p-2 rounded-full bg-gray-800/90 backdrop-blur-sm hover:bg-yellow-400/20 transition-colors"
                      >
                        <Linkedin className="w-4 h-4 text-yellow-400" />
                      </a>
                      <a
                        href="#"
                        className="p-2 rounded-full bg-gray-800/90 backdrop-blur-sm hover:bg-yellow-400/20 transition-colors"
                      >
                        <Twitter className="w-4 h-4 text-yellow-400" />
                      </a>
                      <a
                        href="#"
                        className="p-2 rounded-full bg-gray-800/90 backdrop-blur-sm hover:bg-yellow-400/20 transition-colors"
                      >
                        <Github className="w-4 h-4 text-yellow-400" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-1 group-hover:text-yellow-400 transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-sm text-gray-400">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FAQ Section (No external dependency) --- */}
      <section
        id="faq"
        className="py-24 md:py-32 bg-[#0b0f19] text-white relative overflow-hidden -mt-40"
      >
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-3xl lg:text-4xl font-bold mb-6">
              Frequently Asked{" "}
              <span className="text-yellow-400">Questions</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-400">
              We’re here to help you understand everything about our platform.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-white/10 rounded-xl p-6 bg-gray-900/50 backdrop-blur-sm hover:border-yellow-400/40 transition-colors"
              >
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="w-full flex justify-between items-center text-left font-semibold text-lg focus:outline-none"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-yellow-400 transform transition-transform ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openIndex === index && (
                  <p className="mt-4 text-gray-400 leading-relaxed">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* --- Call-to-Action Button --- */}
          <div className="text-center mt-16">
            <a
              href="#contact-form" // or use your contact form section or external link
              className="relative inline-flex items-center justify-center px-8 py-3 overflow-hidden font-medium text-yellow-400 transition duration-300 ease-out border-2 border-yellow-400 rounded-full shadow-md group hover:text-white"
            >
              <span className="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full bg-yellow-400 group-hover:translate-x-0 ease">
                Contact Us
              </span>
              <span className="absolute flex items-center justify-center w-full h-full text-yellow-400 transition-all duration-300 transform group-hover:translate-x-full ease">
                Join Us
              </span>
              <span className="relative invisible">Join Us</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
