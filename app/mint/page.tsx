import FaqsMint from "@/components/mint/FAQMint";
import HowMint from "@/components/mint/HowMint";
import NFTArea from "@/components/mint/NFTArea";
import React from "react";

const MintHome = () => {
  return (
    <main className="noise-bg">
      <div className="flex min-h-screen flex-col p-24 max-md:p-4">
        <NFTArea />
        <HowMint />
        <FaqsMint />
      </div>
    </main>
  );
};

export default MintHome;
