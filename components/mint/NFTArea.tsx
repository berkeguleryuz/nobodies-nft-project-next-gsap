"use client";
import { Zap, Users, Trophy } from "lucide-react";
import dynamic from "next/dynamic";
import React from "react";
import Image from "next/image";

const TypewriterComponent = dynamic(() => import("typewriter-effect"), {
  ssr: false,
});
import Mint from "./Mint";
import { useActiveWallet } from "thirdweb/react";

const NFTArea = () => {
  const address = useActiveWallet();

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-slate-500/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="text-6xl md:text-8xl font-orbitron font-bold leading-tight">
                <span className="text-white">Part of the </span>
                <div className="text-6xl md:text-8xl font-orbitron font-bold">
                  <span className="text-black animate-pulse">
                    <TypewriterComponent
                      options={{
                        strings: [
                          "Freedom.",
                          "Identity.",
                          "Community.",
                          "Future.",
                        ],
                        autoStart: true,
                        loop: true,
                      }}
                    />
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-3xl md:text-4xl font-orbitron font-semibold text-white">
                Mint Nobodies NFTs
              </h2>
              <div className="flex items-center space-x-4 text-black">
                <span className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-slate-200" />
                  <span>Join the community</span>
                </span>
                <span className="text-gray-600">|</span>
                <span className="flex items-center space-x-2">
                  <Zap className="w-5 h-5 text-blue-400" />
                  <span>Create Community</span>
                </span>
                <span className="text-gray-600">|</span>
                <span className="flex items-center space-x-2">
                  <Trophy className="w-5 h-5 text-yellow-400" />
                  <span>Earn Rewards</span>
                </span>
              </div>
            </div>

            <div className="pt-4">
              {!address ? (
                <div className="group relative inline-flex items-center">
                  <div className="relative flex items-center space-x-3 bg-black hover:bg-slate-800 px-8 py-4 rounded-xl font-orbitron font-bold text-white cursor-pointer transition-all duration-200 transform hover:scale-105">
                    <span className="text-lg">Mint: TBA</span>
                  </div>
                </div>
              ) : (
                <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
                  <Mint />
                </div>
              )}
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="group">
                <div className="bg-gray-800/30 backdrop-blur-xl border border-gray-700/30 rounded-xl p-6 hover:border-nyxara transition-all duration-300 hover:bg-gray-800/50">
                  <div className="text-center space-y-2">
                    <div className="text-4xl font-orbitron font-bold text-black">
                      TBA
                    </div>
                    <div className="text-gray-300 font-medium">NFTs</div>
                  </div>
                </div>
              </div>

              <div className="group">
                <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/30 rounded-xl p-6 hover:border-nyxara transition-all duration-300 hover:bg-gray-800/50">
                  <div className="text-center space-y-2">
                    <div className="text-4xl font-orbitron font-bold bg-gradient-to-t from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                      Nyxara
                    </div>
                    <div className="text-gray-300 font-medium">s00n</div>
                  </div>
                </div>
              </div>

              <div className="group">
                <div className="bg-gray-800/30 backdrop-blur-xl border border-gray-700/30 rounded-xl p-6 hover:border-nyxara transition-all duration-300 hover:bg-gray-800/50">
                  <div className="text-center space-y-2">
                    <div className="text-4xl font-orbitron font-bold text-black">
                      TBA
                    </div>
                    <div className="text-gray-300 font-medium">TBA</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute -inset-8 bg-gradient-to-r from-slate-600/20 via-black to-slate-600/20 rounded-3xl blur-2xl animate-pulse"></div>

              <div className="relative bg-gray-900/80 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-8 hover:border-slate-500/50 transition-all duration-500 transform hover:scale-105">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-orbitron font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-2">
                  Nobodies Collection
                  </h3>
                  <div className="w-16 h-1 bg-gradient-to-r from-black to-slate-500 mx-auto rounded-full" />
                </div>

                <div className="relative mb-6 group">
                  <div className="relative h-80 overflow-hidden rounded-2xl">
                    <Image
                      className="object-cover"
                      src="/no1s/photo5.jpg"
                      alt="No1s NFT"
                      fill
                      priority
                      sizes="(min-width: 768px) 320px, 100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="relative group/logo">
                    <Image
                      src="/no1s/logo.jpg"
                      alt="No1s Logo"
                      height={60}
                      width={60}
                      className="rounded-full border-2 border-gray-600 hover:border-slate-500 transition-all duration-300 cursor-pointer"
                    />
                    <div className="absolute -inset-1 bg-gradient-to-r from-slate-500 to-black rounded-full opacity-0 group-hover/logo:opacity-50 blur transition duration-300" />
                  </div>

                  <div className="text-right">
                    <div className="text-sm text-gray-400 font-medium">
                      Edition
                    </div>
                    <div className="text-xl font-orbitron font-bold text-white">
                      1/TBA
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* Bottom Decorative Line */}
        <div className="mt-20 flex justify-center">
          <div className="w-96 h-1 bg-gradient-to-r from-transparent via-slate-500 to-transparent rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default NFTArea;
