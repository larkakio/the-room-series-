"use client";

import { useEffect, useState } from "react";
import { useAccount, useConnect, useDisconnect } from "wagmi";

export function ConnectWallet() {
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();
  const { connectors, connect, isPending, error } = useConnect();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (isConnected) setOpen(false);
  }, [isConnected]);

  return (
    <div className="relative">
      {!isConnected ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="neon-border rounded-lg px-4 py-2 text-sm font-semibold tracking-wide text-cyan-100 shadow-[0_0_20px_rgba(0,255,255,0.25)] transition hover:shadow-[0_0_28px_rgba(0,255,255,0.45)]"
        >
          Connect wallet
        </button>
      ) : (
        <div className="flex items-center gap-2">
          <span className="max-w-[140px] truncate font-mono text-xs text-slate-300" title={address}>
            {address?.slice(0, 6)}…{address?.slice(-4)}
          </span>
          <button
            type="button"
            onClick={() => disconnect()}
            className="rounded border border-fuchsia-500/40 px-2 py-1 text-xs text-fuchsia-200 hover:bg-fuchsia-500/10"
          >
            Disconnect
          </button>
        </div>
      )}

      {open && !isConnected && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-label="Choose wallet"
          onClick={() => setOpen(false)}
        >
          <div
            className="neon-border max-h-[70vh] w-full max-w-md overflow-y-auto rounded-xl bg-[#0c0c14] p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-cyan-100">Connect a wallet</h2>
              <button
                type="button"
                className="text-slate-400 hover:text-white"
                onClick={() => setOpen(false)}
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <ul className="flex flex-col gap-2">
              {connectors.map((c) => (
                <li key={c.uid}>
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => connect({ connector: c })}
                    className="flex w-full items-center justify-between rounded-lg border border-cyan-500/20 bg-cyan-950/30 px-4 py-3 text-left text-sm text-cyan-50 transition hover:border-cyan-400/50 hover:bg-cyan-900/40 disabled:opacity-40"
                  >
                    <span>{c.name}</span>
                  </button>
                </li>
              ))}
            </ul>
            {error && (
              <p className="mt-2 text-xs text-red-400" role="alert">
                {error.message}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
