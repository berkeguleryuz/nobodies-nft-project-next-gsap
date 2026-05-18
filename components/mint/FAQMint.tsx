import React from "react";
import { HelpCircle, ChevronDown } from "lucide-react";

const FaqsMint = () => {
  return (
    <div id="faqs" className="relative min-h-screen overflow-hidden">
      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-gray-900 backdrop-blur-sm border border-slate-700/50 rounded-full px-6 py-2 mb-8">
            <HelpCircle className="w-5 h-5 text-white" />
            <span className="text-white font-medium">
              Frequently Asked Questions
            </span>
          </div>

          <h2 className="text-5xl md:text-7xl font-orbitron font-bold mb-6">
            <span className="text-white">How NFTs</span>
            <br />
            <span className="text-slate-800">Work?</span>
          </h2>

          <p className="text-xl text-slate-900 max-w-2xl mx-auto leading-relaxed">
            Discover the utility and power behind our revolutionary NFT
            ecosystem. Everything you need to know about joining the collective.
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="grid gap-6">
            {faqData.map((faq, index) => (
              <div key={index} className="group relative">
                <div className="absolute -inset-2 bg-gray-900/80 opacity-0 group-hover:opacity-10 rounded-2xl blur-xl transition-all duration-500" />

                <div className="relative bg-gray-900/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl overflow-hidden hover:border-gray-900/80 transition-all duration-500">
                  <details className="group/details">
                    <summary className="flex justify-between items-center p-8 font-medium cursor-pointer list-none hover:bg-gray-900/80 transition-all duration-300 bg-gray-900/80">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-xl bg-gray-900/80 flex items-center justify-center text-white font-orbitron font-bold text-lg shadow-lg">
                          {String(index + 1).padStart(2, "0")}
                        </div>
                        <span className="text-xl font-orbitron font-bold text-white group-hover/details:text-slate-300 transition-colors duration-300">
                          {faq.question}
                        </span>
                      </div>
                      <div className="transition-transform duration-300 group-open/details:rotate-180">
                        <ChevronDown className="w-6 h-6 text-slate-100" />
                      </div>
                    </summary>

                    <div className="px-8 pb-8">
                      <div className="pl-16">
                        <div className="w-full h-px bg-white mb-6" />
                        <p className="text-slate-300 leading-relaxed text-lg group-open/details:animate-fadeIn">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </details>

                  {/* <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-900/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300" /> */}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-20">
          <div className="inline-flex flex-col items-center space-y-6">
            <div className="w-24 h-1 bg-slate-600 rounded-full" />

            <h3 className="text-3xl font-orbitron font-bold text-white mb-4">
              Ready for the Experience?
            </h3>

            <p className="text-slate-900 max-w-md text-lg">
              Join thousands of members who have already transformed from nobody
              to somebody in our revolutionary ecosystem.
            </p>

            <div className="group relative mt-8">
              <div className="absolute -inset-1 bg-slate-600 rounded-2xl blur opacity-60 group-hover:opacity-100 transition duration-1000" />
              <div className="relative bg-gray-900/80 hover:bg-gray-900 px-12 py-4 rounded-xl font-orbitron font-bold text-white cursor-pointer transition-all duration-200 transform hover:scale-105">
                <span className="text-lg">Get Started Now</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const faqData = [
  {
    question: "Rewards",
    answer:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. In aliquid amet fuga incidunt sint vero recusandae. Veniam beatae porro eum.",
  },
  {
    question: "Activities",
    answer:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. In aliquid amet fuga incidunt sint vero recusandae. Veniam beatae porro eum.",
  },
  {
    question: "Utility",
    answer:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. In aliquid amet fuga incidunt sint vero recusandae. Veniam beatae porro eum.",
  },
  {
    question: "Community Creation",
    answer:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. In aliquid amet fuga incidunt sint vero recusandae. Veniam beatae porro eum.",
  },
];

export default FaqsMint;
