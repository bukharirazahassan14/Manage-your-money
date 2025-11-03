import Image from "next/image";

export default function Features() {
  return (
    <section
      id="features"
      className="relative z-20 -mt-6 bg-[#0b0f19] px-4 sm:px-6 lg:px-8 py-16 isolate"
    >
      <div className="mx-auto max-w-[1560px] rounded-3xl shadow-lg py-16 px-6 lg:px-12 bg-gray-900 mt-55">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            {/* Left Content */}
            <div className="flex flex-col justify-center text-center lg:text-left w-full lg:w-1/2 xl:w-1/2 ">
              <h2 className="text-3xl sm:text-4xl md:text-4xl font-bold leading-snug text-white">
                New generation mobile<br />
                bank. An easy way to<br />
                <span className="text-cyan-400 whitespace-nowrap">
                  manage your finances
                </span><br />
                directly from your smartphone*.
              </h2>
              <p className="text-gray-400 mt-50 text-lg">
                *Serviced by{" "}
                <span className="font-semibold text-white">
                  Universal Bank
                </span>
              </p>
            </div>

            {/* Right Grid */}
            <div className="w-full lg:w-1/2 xl:w-1/2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 xl:gap-12">
                {/* Feature 1 */}
                <div className="text-center sm:text-left">
                  <Image
                    src="/payment-B7QoJTYi.svg"
                    alt="Easy payments icon"
                    width={64}
                    height={64}
                    className="mx-auto sm:mx-0 drop-shadow-[0_8px_24px_rgba(99,102,241,0.18)]"
                  />
                  <h3 className="text-xl font-semibold mt-5 mb-2 text-white">
                    Easy payments
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    Easily make payments through the app using
                    multiple payment methods, quickly and securely.
                  </p>
                </div>

                {/* Feature 2 */}
                <div className="text-center sm:text-left">
                  <Image
                    src="/security-D8f_zx1h.svg"
                    alt="Data security icon"
                    width={64}
                    height={64}
                    className="mx-auto sm:mx-0 drop-shadow-[0_8px_24px_rgba(99,102,241,0.18)]"
                  />
                  <h3 className="text-xl font-semibold mt-5 mb-2 text-white">
                    Data security
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    Advanced security ensures that your data stays
                    safe from unauthorized access at all times.
                  </p>
                </div>

                {/* Feature 3 */}
                <div className="text-center sm:text-left">
                  <Image
                    src="/statistics-DvIjmgY3.svg"
                    alt="Cost statistics icon"
                    width={64}
                    height={64}
                    className="mx-auto sm:mx-0 drop-shadow-[0_8px_24px_rgba(99,102,241,0.18)]"
                  />
                  <h3 className="text-xl font-semibold mt-5 mb-2 text-white">
                    Cost statistics
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    Track your spending and view clear visual insights
                    by category or period — manage smarter.
                  </p>
                </div>

                {/* Feature 4 */}
                <div className="text-center sm:text-left">
                  <Image
                    src="/support-BEh7Plk2.svg"
                    alt="Support 24/7 icon"
                    width={64}
                    height={64}
                    className="mx-auto sm:mx-0 drop-shadow-[0_8px_24px_rgba(99,102,241,0.18)]"
                  />
                  <h3 className="text-xl font-semibold mt-5 mb-2 text-white">
                    Support 24/7
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    Get help anytime — our dedicated team is always
                    ready to assist you, day or night.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
