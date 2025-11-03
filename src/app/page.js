"use client";
import Head from "next/head";
import Header from "../app/components/Header";
import Hero from "../app/components/Hero";
import Features from "../app/components/Features";
import HowItWorks from "../app/components/HowItWorks";
import Pricing from "../app/components/Pricing";
import Reviews from "../app/components/Reviews";
import Insights from "../app/components/Insights";
import Contact from "../app/components/Contact";
import Footer from "../app/components/Footer";

export default function Home() {
  return (
    <>
      <Head>
        <title>SaaS Software Landing</title>
        <meta name="description" content="Modern SaaS & IT Solutions" />
      </Head>

      <Header />
      <main className="scroll-smooth">
        <section id="overview" className="scroll-mt-8">
          <Hero />
        </section>
        <section id="features" className="scroll-mt-8">
          <Features />
        </section>
        <section id="how-it-works" className="scroll-mt-8">
          <HowItWorks />
        </section>
        <section id="reviews" className="scroll-mt-8">
          <Reviews />
        </section>
        <section id="insights" className="scroll-mt-8">
          <Insights />
        </section>
         <section id="pricing" className="scroll-mt-8">
          <Pricing />
        </section>
        <section id="contact" className="scroll-mt-8">
          <Contact />
        </section>
      </main>
      <Footer />
    </>
  );
}
