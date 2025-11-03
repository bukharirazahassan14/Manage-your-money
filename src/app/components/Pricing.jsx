"use client";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "$29",
    period: "/month",
    description: "Perfect for personal projects and small teams looking for stability in their finances.",
    features: [
      "5 Budgets & Goals",
      "10GB High-Speed Storage for records",
      "Basic Expense Tracking",
      "Standard Email Support",
      "Security & Data Encryption",
    ],
  },
  {
    name: "Professional",
    price: "$79",
    period: "/month",
    description: "The ideal package for growing businesses and individuals serious about financial control.",
    featured: true,
    features: [
      "Unlimited Budgeting Tools",
      "100GB Dedicated Storage",
      "Advanced Cash Flow Analysis",
      "24/7 Priority Support",
      "Custom Financial Reporting",
      "Advanced Analytics Dashboard",
      "Full API Access for Integrations",
    ],
  },
  {
    name: "Enterprise",
    price: "$199",
    period: "/month",
    description: "Designed for large organizations requiring dedicated resources and comprehensive financial oversight.",
    features: [
      "Everything in Professional",
      "Unlimited Scalable Storage",
      "White Label Capabilities",
      "Dedicated Account Manager",
      "Guaranteed SLA",
      "Custom Integrations",
      "Enhanced Security Audit",
    ],
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="min-h-screen flex flex-col justify-center items-center bg-[#0b0f19] text-white px-4 py-24 sm:py-32 -mt-20"
    >
      <div className="text-center mb-16 max-w-4xl">
        <span className="text-indigo-400 text-sm font-semibold uppercase tracking-widest block mb-2">
          Transparent Pricing
        </span>
        <h2 className="text-4xl sm:text-5xl font-extrabold mb-5 leading-tight">
          Manage Your <span className="text-yellow-400">Money</span> in One Application
        </h2>
        <p className="text-lg text-gray-400 mx-auto">
          Choose a subscription tier that gives you the predictive power and control your finances deserve.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 max-w-7xl w-full">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`relative p-8 sm:p-10 rounded-3xl flex flex-col justify-between h-full transition-all duration-500 shadow-xl ${
              plan.featured
                ? "border-2 border-indigo-500 bg-gray-900 shadow-indigo-500/50 transform scale-[1.03] lg:scale-[1.05]"
                : "border-gray-800 bg-gray-900/80 hover:border-indigo-500/50"
            }`}
          >
            {plan.featured && (
              <div className="absolute top-0 right-0 left-0 h-2 rounded-t-3xl bg-gradient-to-r from-indigo-500 to-purple-500"></div>
            )}
            
            <div className="flex flex-col">
                <div className="text-center mb-8 pt-4">
                {plan.featured && (
                    <div className="inline-block mb-3 px-4 py-1 text-xs font-bold text-white uppercase tracking-wider bg-indigo-600 rounded-full shadow-md shadow-indigo-600/30">
                        Most Popular
                    </div>
                )}
                <h3 className="text-3xl font-extrabold mb-2 text-white">{plan.name}</h3>
                <p className="text-sm text-gray-400 mt-1">{plan.description}</p>
                </div>

                <div className="flex items-baseline justify-center mb-10">
                    <span className="text-7xl font-extrabold text-white">
                    {plan.price}
                    </span>
                    <span className="text-2xl text-gray-400 ml-2">{plan.period}</span>
                </div>

                <div className="w-full h-[1px] bg-gray-700/50 mb-8"></div>

                <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-4">
                    <div className="mt-0.5 flex-shrink-0">
                        <Check className={`w-5 h-5 ${plan.featured ? "text-indigo-400" : "text-gray-500"}`} />
                    </div>
                    <span className="text-base text-gray-300">{feature}</span>
                    </li>
                ))}
                </ul>
            </div>

            {/* Custom Modern Button */}
            <button
              className={`w-full py-3 rounded-xl text-base font-bold transition-all duration-300 transform ${
                plan.featured
                  ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-xl shadow-indigo-600/50"
                  : "bg-gray-700 hover:bg-indigo-600/20 text-white border border-gray-600"
              }`}
            >
              {plan.featured ? "Get Started Now" : "Start Free Trial"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
