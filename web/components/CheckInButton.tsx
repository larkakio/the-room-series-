"use client";

import { useCallback, useState } from "react";
import { base } from "wagmi/chains";
import { useAccount, useSwitchChain, useWriteContract } from "wagmi";
import { getCheckInDataSuffix } from "@/lib/builder-suffix";
import { checkInAbi } from "@/lib/check-in-abi";

function getContractAddress(): `0x${string}` | null {
  const raw = process.env.NEXT_PUBLIC_CHECK_IN_CONTRACT_ADDRESS;
  if (!raw?.startsWith("0x") || raw.length !== 42) return null;
  return raw as `0x${string}`;
}

export function CheckInButton() {
  const { address, isConnected, chainId } = useAccount();
  const { writeContractAsync, isPending, error } = useWriteContract();
  const { switchChainAsync } = useSwitchChain();
  const [localError, setLocalError] = useState<string | null>(null);
  const [lastHash, setLastHash] = useState<string | null>(null);

  const contractAddress = getContractAddress();

  const onCheckIn = useCallback(async () => {
    setLocalError(null);
    setLastHash(null);
    if (!contractAddress) {
      setLocalError("Contract address not configured.");
      return;
    }
    if (!isConnected || !address) {
      setLocalError("Connect your wallet first.");
      return;
    }
    if (chainId !== base.id) {
      try {
        await switchChainAsync({ chainId: base.id });
      } catch {
        setLocalError("Could not switch to Base.");
        return;
      }
    }

    const dataSuffix = getCheckInDataSuffix();
    try {
      const hash = await writeContractAsync({
        address: contractAddress,
        abi: checkInAbi,
        functionName: "checkIn",
        chainId: base.id,
        ...(dataSuffix ? { dataSuffix } : {}),
      });
      setLastHash(hash);
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Transaction failed.";
      setLocalError(msg);
    }
  }, [address, chainId, contractAddress, isConnected, switchChainAsync, writeContractAsync]);

  if (!contractAddress) {
    return (
      <p className="text-xs text-slate-500">
        Daily check-in unavailable (set <code className="text-slate-400">NEXT_PUBLIC_CHECK_IN_CONTRACT_ADDRESS</code>
        ).
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-1">
      <button
        type="button"
        onClick={onCheckIn}
        disabled={!isConnected || isPending}
        className="rounded-lg border border-emerald-400/40 bg-emerald-950/50 px-4 py-2 text-sm font-medium text-emerald-100 shadow-[0_0_16px_rgba(16,185,129,0.2)] transition hover:border-emerald-300/60 hover:shadow-[0_0_24px_rgba(16,185,129,0.35)] disabled:cursor-not-allowed disabled:opacity-40"
      >
        {isPending ? "Confirm in wallet…" : "Daily check-in (Base)"}
      </button>
      {lastHash && (
        <a
          className="text-xs text-cyan-400 underline hover:text-cyan-300"
          href={`https://basescan.org/tx/${lastHash}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          View on Basescan
        </a>
      )}
      {(localError || error) && (
        <p className="max-w-xs text-xs text-red-400" role="alert">
          {localError ?? error?.message}
        </p>
      )}
    </div>
  );
}
