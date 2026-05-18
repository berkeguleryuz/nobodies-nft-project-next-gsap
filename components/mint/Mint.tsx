"use client";
import React, { useState } from "react";
import {
  TransactionButton,
  useActiveAccount,
  useReadContract,
} from "thirdweb/react";
import {
  claimTo,
  getActiveClaimCondition,
  totalSupply,
} from "thirdweb/extensions/erc1155";
import { getContract } from "thirdweb/contract";
import { defineChain } from "thirdweb/chains";
import { createThirdwebClient } from "thirdweb";
import { NO1S_CONTRACT_ADDRESS, tokenId } from "@/lib/settings";
import { cn } from "@/lib/utils";

// Mint şu an pasif. Vercel'de NEXT_PUBLIC_THIRDWEB_CLIENT_ID tanımlı
// olmadığında build prerender sırasında patlamasın diye placeholder fallback.
const client = createThirdwebClient({
  clientId: process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID || "placeholder",
});

const chain = defineChain(1);

const contract = getContract({
  client,
  chain,
  address: NO1S_CONTRACT_ADDRESS,
});

const formatPrice = (price: bigint, decimals: number = 18) => {
  const divisor = BigInt(10) ** BigInt(decimals);
  const whole = price / divisor;
  const fraction = price % divisor;

  if (fraction === BigInt(0)) {
    return whole.toString();
  }

  const fractionStr = fraction.toString().padStart(decimals, "0");
  const trimmedFraction = fractionStr.replace(/0+$/, "");

  return trimmedFraction ? `${whole}.${trimmedFraction}` : whole.toString();
};

const Mint = () => {
  const account = useActiveAccount();
  const [quantity, setQuantity] = useState(1);
  const { data: claimCondition, isLoading: isLoadingClaimCondition } =
    useReadContract(getActiveClaimCondition, {
      contract,
      tokenId: BigInt(tokenId),
    });

  const { data: totalMinted, isLoading: isLoadingSupply } = useReadContract(
    totalSupply,
    {
      contract,
      id: BigInt(tokenId),
    },
  );

  const isLoading = isLoadingClaimCondition || isLoadingSupply;

  const pricePerToken = BigInt(0);
  const totalPrice = pricePerToken * BigInt(quantity);
  const currencySymbol = "ETH";

  const maxClaimableSupply = claimCondition?.maxClaimableSupply || BigInt(0);
  const currentSupply = totalMinted || BigInt(0);
  const isSoldOut =
    currentSupply >= maxClaimableSupply && maxClaimableSupply > 0;

  const displayPrice = formatPrice(totalPrice, 18);

  const getButtonText = () => {
    if (isSoldOut) {
      return "TBA";
    }

    if (pricePerToken === BigInt(0)) {
      return "Mint (TBA)";
    }

    return `Mint (${displayPrice} ${currencySymbol})`;
  };

  const maxClaimablePerWallet =
    claimCondition?.quantityLimitPerWallet || BigInt(10);
  const maxQuantity = Number(
    maxClaimablePerWallet > BigInt(100) ? BigInt(100) : maxClaimablePerWallet,
  );

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        {isLoading ? (
          <p className="text-center">Loading...</p>
        ) : (
          <>
            <div className="text-center space-y-2">
              {currentSupply !== undefined && maxClaimableSupply > 0 && (
                <p className="text-sm text-gray-600">
                  {currentSupply.toString()} / {maxClaimableSupply.toString()}{" "}
                  minted
                </p>
              )}
            </div>

            <div className="border-b pb-4 mb-4">
              <p className="text-lime-700 dark:text-lime-200 mb-2">Quantity</p>
              <div className="flex gap-5 justify-start items-center">
                <button
                  className="text-2xl font-bold w-8 h-8 flex items-center justify-center border rounded hover:bg-gray-100"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}>
                  -
                </button>

                <h4 className="text-2xl font-bold min-w-[2rem] text-center">
                  {quantity}
                </h4>

                <button
                  className="text-2xl font-bold w-8 h-8 flex items-center justify-center border rounded hover:bg-gray-100"
                  onClick={() =>
                    setQuantity((q) => Math.min(maxQuantity, q + 1))
                  }
                  disabled={quantity >= maxQuantity}>
                  +
                </button>
              </div>
            </div>

            <div className="flex justify-center">
              {isSoldOut ? (
                <div
                  className={cn(
                    "flex gap-3 justify-center self-start px-12 py-5 mt-4 font-bold text-center text-white whitespace-nowrap bg-gray-600 rounded-3xl max-md:px-5 cursor-not-allowed",
                  )}>
                  Sold Out
                </div>
              ) : !account ? (
                <div
                  className={cn(
                    "flex gap-3 justify-center self-start px-12 py-5 mt-4 font-bold text-center text-white whitespace-nowrap bg-blue-600 rounded-3xl max-md:px-5",
                  )}>
                  Connect Wallet
                </div>
              ) : (
                <TransactionButton
                  transaction={() =>
                    claimTo({
                      contract,
                      to: account.address,
                      tokenId: BigInt(tokenId),
                      quantity: BigInt(quantity),
                    })
                  }
                  onTransactionSent={(result) => {
                    console.log(
                      "Transaction submitted",
                      result.transactionHash,
                    );
                  }}
                  onTransactionConfirmed={(receipt) => {
                    console.log(
                      "Transaction confirmed",
                      receipt.transactionHash,
                    );
                    setQuantity(1);
                    alert("Successfully minted NFTs!");
                  }}
                  onError={(error) => {
                    console.error("Transaction error", error);
                    alert("Error minting NFTs: " + error.message);
                  }}
                  className={cn(
                    "flex gap-3 justify-center self-start px-12 py-5 mt-4 font-bold text-center !text-white whitespace-nowrap !bg-amber-600 rounded-3xl max-md:px-5 hover:!bg-amber-700 transition-colors disabled:opacity-50",
                  )}>
                  {getButtonText()}
                </TransactionButton>
              )}
            </div>

            {claimCondition && (
              <div className="text-center text-sm text-gray-600 space-y-1">
                <p>Max per wallet: {maxClaimablePerWallet.toString()}</p>
                {pricePerToken > 0 && (
                  <p>
                    Price per token: {formatPrice(pricePerToken, 18)}{" "}
                    {currencySymbol}
                  </p>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Mint;
