"use client";
import Image from "next/image";

export default function Insights() {
  const stats = [
    {
      img: "/payment-B7QoJTYi.svg",
      value: "355",
      unit: "billions",
      label: "Money spent",
    },
    {
      img: "/users-YdhUZP1A.svg",
      value: "3.4",
      unit: "millions",
      label: "Application users",
    },
    {
      img: "/statistics-DvIjmgY3.svg",
      value: "1.2",
      unit: "billions",
      label: "Transactions a month",
    },
    {
      img: "/cashback-ByPagMsq.svg",
      value: "1.7",
      unit: "billions",
      label: "Accrued cashback",
    },
  ];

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

  return (
    <>
      <section id="insights" className="bg-[#0b0f19] text-white pt-10 pb-20">
        <div className="container mx-auto px-6">
          {/* Top Section */}
          <div className="flex flex-col md:flex-row pt-4 md:pt-8 lg:pt-12 pb-8 mt-2 gap-6">
            {/* Left Heading */}
            <div className="md:w-1/2 xl:w-5/12 mb-6 md:mb-0">
              <h2 className="text-4xl md:text-5xl font-bold leading-snug">
                We offer{" "}
                <span className="text-yellow-400">beneficial conditions</span>{" "}
                for all categories of users
              </h2>
            </div>

            {/* Right List */}
            <div className="md:w-1/2 xl:w-5/12 xl:ml-auto">
              <ul className="list-none space-y-3">
                {[
                  "Banking transactions are free for you",
                  "No monthly cash commission",
                  "Manage payments and transactions online",
                  "Receive real-time alerts",
                  "Receive payment from international banks",
                ].map((item, i) => (
                  <li key={i} className="flex items-start text-lg">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-6 h-6 text-yellow-400 mr-3 mt-[3px] flex-shrink-0"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10s10-4.486 10-10S17.514 2 12 2m0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8s8 3.589 8 8s-3.589 8-8 8"></path>
                      <path d="M9.999 13.587L7.7 11.292l-1.412 1.416l3.713 3.705l6.706-6.706l-1.414-1.414z"></path>
                    </svg>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* --- Business Services Section --- */}
          <div className="flex flex-col md:flex-row items-center justify-center py-10 gap-6">
            <div className="md:order-2 md:w-1/2 flex justify-center mb-6 md:mb-0">
              <Image
                src="/business-oUBxKoyD.png"
                alt="Businessman"
                width={640}
                height={480}
                className="rounded-xl"
              />
            </div>
            <div className="md:order-1 md:w-1/2 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-semibold mb-4">
                For business services
              </h2>
              <p className="text-gray-300 text-lg pb-4 leading-relaxed">
                Our app simplifies the process of tracking your companys
                financial health. From cash flow analysis to expense tracking,
                our app offers a wide range of tools that help you make informed
                decisions about your business finances. Stay on top of your
                financial performance.
              </p>
              <a
                href="#"
                className="inline-flex items-center text-yellow-400 border border-yellow-400 px-5 py-2 rounded-lg hover:bg-yellow-400 hover:text-black transition"
              >
                Learn more
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 ml-2"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M10.707 17.707L16.414 12l-5.707-5.707l-1.414 1.414L13.586 12l-4.293 4.293z"></path>
                </svg>
              </a>
            </div>
          </div>

          {/* --- Startups Section --- */}
          <div className="flex flex-col md:flex-row items-center justify-center py-10 gap-6">
            <div className="md:w-1/2 flex justify-center mb-6 md:mb-0">
              <Image
                src="/startups-4vrqsb2h.png"
                alt="Startupper"
                width={636}
                height={480}
                className="rounded-xl"
              />
            </div>
            <div className="md:w-1/2 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-semibold mb-4">
                Offer for startups
              </h2>
              <p className="text-gray-300 text-lg pb-4 leading-relaxed">
                Starting a new business is a challenging venture, and managing
                your finances can be overwhelming. Our app offers a range of
                features designed specifically for startups, from budget
                tracking to financial planning. It helps you make informed
                decisions and focus on growing your business.
              </p>
              <a
                href="#"
                className="inline-flex items-center text-yellow-400 border border-yellow-400 px-5 py-2 rounded-lg hover:bg-yellow-400 hover:text-black transition"
              >
                Learn more
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 ml-2"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M10.707 17.707L16.414 12l-5.707-5.707l-1.414 1.414L13.586 12l-4.293 4.293z"></path>
                </svg>
              </a>
            </div>
          </div>

          {/* --- Students Section --- */}
          <div className="flex flex-col md:flex-row items-center justify-center py-10 gap-6">
            <div className="md:order-2 md:w-1/2 flex justify-center mb-6 md:mb-0">
              <Image
                src="/students-B1NiU4DY.png"
                alt="Student"
                width={640}
                height={480}
                className="rounded-xl"
              />
            </div>
            <div className="md:order-1 md:w-1/2 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-semibold mb-4">
                Benefits for students
              </h2>
              <p className="text-gray-300 text-lg pb-4 leading-relaxed">
                Managing your finances as a student can be difficult, but our
                app makes it easy. It offers a variety of features that help you
                track your expenses, set budgets, and save money. Easily monitor
                your spending habits and make informed decisions about your
                finances. Start managing your money like a pro!
              </p>
              <a
                href="#"
                className="inline-flex items-center text-yellow-400 border border-yellow-400 px-5 py-2 rounded-lg hover:bg-yellow-400 hover:text-black transition"
              >
                Learn more
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 ml-2"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M10.707 17.707L16.414 12l-5.707-5.707l-1.414 1.414L13.586 12l-4.293 4.293z"></path>
                </svg>
              </a>
            </div>
          </div>

          {/* --- Stats (Centered Row, No Scroll) --- */}

          <div className="flex flex-wrap justify-center items-center gap-6 px-6 p-8 ">
            {stats.map((item, i) => (
              <div
                key={i}
                className="w-[300px] md:w-[340px] bg-gray-900 rounded-3xl shadow-lg text-center p-8 hover:scale-105 hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex flex-col items-center">
                  <Image
                    src={item.img}
                    alt={item.label}
                    width={80}
                    height={80}
                    className="drop-shadow-[0_0_15px_rgba(255,215,0,0.25)]"
                  />
                  <h3 className="text-5xl font-extrabold pt-5 mb-2 text-white">
                    {item.value}{" "}
                    <span className="text-2xl text-yellow-400 font-semibold">
                      {item.unit}
                    </span>
                  </h3>
                  <p className="text-gray-300 text-lg">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section className="relative bg-[#0b0f19] hidden">
        <div className="relative z-10 py-10 container mx-auto px-4">
          {/* Awards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 py-6">
            {[
              { title: "Apple design", subtitle: "Award winner", year: "2022" },
              {
                title: "Google Play",
                subtitle: "Editor's choice",
                year: "2023",
              },
              { title: "App Store", subtitle: "App of the week", year: "2024" },
            ].map((award, index) => (
              <div
                key={index}
                className="flex justify-center items-center text-center"
              >
                <div className="flex items-center">
                  {/* Palm Left */}
                  <div className="block dark:hidden">
                    <Image
                      src="/palm-branch-left-light-1v3X_8jQ.svg"
                      alt="Palm left"
                      width={32}
                      height={32}
                    />
                  </div>
                  <div className="hidden dark:block">
                    <Image
                      src="/palm-branch-left-dark-BmwvN2Wv.svg"
                      alt="Palm left dark"
                      width={32}
                      height={32}
                    />
                  </div>

                  {/* Award Text */}
                  <div className="px-4">
                    <div className="text-lg opacity-80 mb-1 text-gray-400">
                      {award.title}
                    </div>
                    <h3 className="text-xl text-white uppercase mb-1 font-semibold">
                      {award.subtitle}
                    </h3>
                    <div className="text-lg opacity-80 text-gray-400">
                      {award.year}
                    </div>
                  </div>

                  {/* Palm Right */}
                  <div className="block dark:hidden">
                    <Image
                      src="/palm-branch-right-light-Cl_qPv1g.svg"
                      alt="Palm right"
                      width={32}
                      height={32}
                    />
                  </div>
                  <div className="hidden dark:block">
                    <Image
                      src="/palm-branch-right-dark-D-wGnpAD.svg"
                      alt="Palm right dark"
                      width={32}
                      height={32}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Download App Section */}
          <section className="relative flex flex-col lg:flex-row items-center justify-center lg:justify-end py-10 lg:pb-0 mb-4">
            <div className="text-center lg:text-left px-4 lg:pe-12 max-w-xl">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                Download <span className="text-yellow-400">Saas</span> app
              </h2>
              <p className="text-lg text-gray-300 mb-8">
                Take control of your finances and download our mobile app today!
                Start tracking your expenses, budgeting wisely, and achieving
                your financial goals with ease. Don’t wait — take the first step
                towards financial freedom now!
              </p>

              {/* Store Buttons */}
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                {/* App Store */}
                <a
                  href="/silicon-react/app-showcase-v3"
                  className="bg-black dark:bg-gray-800 hover:bg-gray-900 px-4 py-2 rounded-lg flex justify-center items-center transition"
                >
                  <Image
                    src="/appstore-light-DrcKLkAh.svg"
                    alt="App Store"
                    className="block dark:hidden"
                    width={124}
                    height={40}
                  />
                  <Image
                    src="/appstore-dark-3jAp7B7a.svg"
                    alt="App Store"
                    className="hidden dark:block"
                    width={124}
                    height={40}
                  />
                </a>

                {/* Google Play */}
                <a
                  href="/silicon-react/app-showcase-v3"
                  className="bg-black dark:bg-gray-800 hover:bg-gray-900 px-4 py-2 rounded-lg flex justify-center items-center transition"
                >
                  <Image
                    src="/googleplay-light-nnypHo5Y.svg"
                    alt="Google Play"
                    className="block dark:hidden"
                    width={139}
                    height={40}
                  />
                  <Image
                    src="/googleplay-dark-LLn1r_h2.svg"
                    alt="Google Play"
                    className="hidden dark:block"
                    width={139}
                    height={40}
                  />
                </a>
              </div>
            </div>

            {/* Right-side App Image */}
            <div className="hidden lg:block mt-10 lg:mt-0">
              <Image
                src="/screens-GRgazJ9U.png"
                alt="Mobile app screens"
                width={900}
                height={600}
                className="mx-auto"
              />
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
