import React from "react";
import Image from "next/image";
import {
  Wallet,
  Users,
  Activity,
  Trophy,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const HowMint = () => {
  const steps = [
    {
      id: "01",
      title: "Connect Wallet & Mint",
      description:
        "Connect your Web3 wallet and mint your Nobodies NFT to join the collective. Each NFT grants you unique access to our ecosystem.",
      image: "/no1s/photo1.jpg",
      icon: <Wallet className="w-8 h-8" />,
      color: "bg-gray-900/60",
      hoverColor: "hover:bg-gray-900/60",
      textColor: "text-slate-300",
      borderColor: "border-gray-900/50",
    },
    {
      id: "02",
      title: "Join The Community",
      description:
        "Become part of the Nobodies collective. Access exclusive channels, events, and collaborate with fellow members in our digital realm.",
      image: "/no1s/photo3.jpg",
      icon: <Users className="w-8 h-8" />,
      color: "bg-gray-900/60",
      hoverColor: "hover:bg-gray-900/60",
      textColor: "text-slate-300",
      borderColor: "border-gray-900/50",
    },
    {
      id: "03",
      title: "Participate & Create",
      description:
        "Engage in activities, create content, and contribute to the ecosystem. Your participation shapes the future of the collective.",
      image: "/no1s/photo5.jpg",
      icon: <Activity className="w-8 h-8" />,
      color: "bg-gray-900/60",
      hoverColor: "hover:bg-gray-900/60",
      textColor: "text-slate-300",
      borderColor: "border-gray-900/50",
    },
    {
      id: "04",
      title: "Unlock Rewards",
      description:
        "Earn tokens, unlock exclusive perks, and gain access to special drops. Your journey as a No1 leads to endless possibilities.",
      image: "/no1s/photo7.jpg",
      icon: <Trophy className="w-8 h-8" />,
      color: "bg-gray-900/60",
      hoverColor: "hover:bg-gray-900/20",
      textColor: "text-slate-300",
      borderColor: "border-gray-900/50",
    },
  ];

  return (
    <div id="how" className="relative min-h-screen overflow-hidden">
      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-gray-900 backdrop-blur-sm border border-slate-700/50 rounded-full px-6 py-2 mb-8">
            <Sparkles className="w-5 h-5 text-white" />
            <span className="text-white font-medium">How It Works</span>
          </div>

          <h2 className="text-5xl md:text-7xl font-orbitron font-bold mb-6">
            <span className="text-white">Join The</span>
            <br />
            <span className="text-slate-800">Nobodies Collective</span>
          </h2>

          <p className="text-xl text-slate-900 max-w-2xl mx-auto leading-relaxed">
            Discover your path from nobody to somebody in our revolutionary
            ecosystem. Four simple steps to unlock infinite possibilities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.id} className="group relative">
              {index < steps.length - 1 && (
                <div className="hidden xl:block absolute top-1/2 -right-4 z-20">
                  <ArrowRight className="w-8 h-8 text-slate-600 group-hover:text-white transition-colors duration-300" />
                </div>
              )}

              <div
                className={`absolute -inset-4 bg-slate-600 opacity-0 group-hover:opacity-10 rounded-3xl blur-xl transition-all duration-500`}
              />

              <div
                className={`relative bg-gray-900/80 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 hover:${step.borderColor} hover:bg-gray-900 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 h-full`}>
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-16 h-16 rounded-2xl ${step.color} ${step.hoverColor} flex items-center justify-center text-white font-orbitron font-bold text-xl shadow-lg transition-colors duration-300`}>
                    {step.id}
                  </div>
                  <div
                    className={`p-3 rounded-xl ${step.color} ${step.hoverColor} text-white transition-colors duration-300`}>
                    {step.icon}
                  </div>
                </div>

                <div className="relative mb-6 group/image">
                  <div className="relative overflow-hidden rounded-2xl">
                    <Image
                      src={step.image}
                      alt={step.title}
                      width={300}
                      height={200}
                      className="w-full h-48 object-cover transition-transform duration-500 brightness-100"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h3
                    className={`text-2xl font-orbitron font-bold text-white group-hover:${step.textColor} transition-all duration-300`}>
                    {step.title}
                  </h3>

                  <p className="text-slate-300 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-20">
          <div className="inline-flex flex-col items-center space-y-6">
            <div className="w-24 h-1 bg-slate-600 rounded-full" />

            <div className="group relative">
              <div className="absolute -inset-1 bg-slate-600 rounded-2xl blur opacity-60 group-hover:opacity-100 transition duration-1000" />
              <div className="relative bg-gray-900/80 hover:bg-gray-900 px-12 py-4 rounded-xl font-orbitron font-bold text-white cursor-pointer transition-all duration-200 transform hover:scale-105">
                <span className="text-lg">Start Your Journey</span>
              </div>
            </div>

            <p className="text-slate-900 max-w-md">
              Ready to transform from nobody to somebody? Your journey into the
              Nobodies collective begins now.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-20 border-t border-slate-700">
          <div className="text-center group">
            <div className="text-3xl font-orbitron font-bold text-white group-hover:scale-110 transition-transform duration-300">
              ∞
            </div>
            <div className="text-slate-900 mt-2">Possibilities</div>
          </div>

          <div className="text-center group">
            <div className="text-3xl font-orbitron font-bold text-white group-hover:scale-110 transition-transform duration-300">
              TBA
            </div>
            <div className="text-slate-900 mt-2">Members</div>
          </div>

          <div className="text-center group">
            <div className="text-3xl font-orbitron font-bold text-white group-hover:scale-110 transition-transform duration-300">
              24/7
            </div>
            <div className="text-slate-900 mt-2">Active</div>
          </div>

          <div className="text-center group">
            <div className="text-3xl font-orbitron font-bold text-white group-hover:scale-110 transition-transform duration-300">
              1/1
            </div>
            <div className="text-slate-900 mt-2">Unique</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowMint;
