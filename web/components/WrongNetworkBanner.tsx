"use client";

import { base } from "wagmi/chains";
import { useAccount, useSwitchChain } from "wagmi";

export function WrongNetworkBanner() {
  const { chainId, isConnected } = useAccount();
  const { switchChainAsync, isPending } = useSwitchChain();

  if (!isConnected || chainId === base.id) {
    return null;
  }

  return (
    <div
      className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-500/40 bg-amber-950/90 px-4 py-2 text-sm text-amber-100"
      role="status"
    >
      <span>Wrong network — switch to Base to sign transactions.</span>
      <button
        type="button"
        onClick={() => switchChainAsync({ chainId: base.id })}
        disabled={isPending}
        className="rounded border border-amber-400/60 px-3 py-1 font-medium text-amber-50 transition hover:bg-amber-500/20 disabled:opacity-50"
      >
        {isPending ? "Switching…" : "Switch to Base"}
      </button>
    </div>
  );
}
