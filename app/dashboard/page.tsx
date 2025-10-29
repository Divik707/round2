"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";
import { useWallet } from "@solana/wallet-adapter-react";

/* -------------------------------
   Background Grid Component
-------------------------------- */
function GridBackgroundDemo({ children }: { children?: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center bg-white dark:bg-black cursor-none">
      <div
        className={cn(
          "absolute inset-0",
          "[background-size:40px_40px]",
          "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
          "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]"
        )}
      />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black" />
      <div className="relative z-20 w-full max-w-5xl px-6">{children}</div>
    </div>
  );
}

/* -------------------------------
   Custom Cursor (Hand Pointer)
-------------------------------- */
function CustomCursor({ walletAddress }: { walletAddress: string | null }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 z-[9999] pointer-events-none"
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      <div className="flex items-center space-x-2">
        {/* 🖐 Hand Pointer SVG */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="white"
          viewBox="0 0 24 24"
          className="w-5 h-5 drop-shadow-[0_0_4px_rgba(0,0,0,0.4)]"
        >
          <path d="M11 2a1 1 0 0 0-1 1v8h-1V5a1 1 0 0 0-2 0v6H6V7a1 1 0 0 0-2 0v7.586a2 2 0 0 0 .586 1.414l5.707 5.707a2 2 0 0 0 2.828 0l5.707-5.707A2 2 0 0 0 20 14.586V10a1 1 0 0 0-2 0v3h-1V6a1 1 0 0 0-2 0v5h-1V3a1 1 0 0 0-1-1h-2z" />
        </svg>

        {walletAddress && (
          <span className="text-xs bg-black/80 text-white px-2 py-1 rounded-md backdrop-blur-md">
            {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
          </span>
        )}
      </div>
    </motion.div>
  );
}

/* -------------------------------
   Dashboard Page (Default Export)
-------------------------------- */
export default function DashboardPage() {
  const { publicKey } = useWallet();
  const walletAddress = publicKey ? publicKey.toBase58() : null;

  return (
    <>
      <CustomCursor walletAddress={walletAddress} />

      <GridBackgroundDemo>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-neutral-300 dark:border-neutral-700 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl p-10 shadow-2xl"
        >
          <h1 className="text-4xl font-bold text-center bg-gradient-to-r from-slate-100 to-slate-500 bg-clip-text text-transparent mb-8">
            Welcome to Your Dashboard
          </h1>

          <p className="text-center text-neutral-600 dark:text-neutral-300 mb-8">
            Your connected wallet:{" "}
            {walletAddress ? (
              <span className="font-semibold text-slate-400">
                {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
              </span>
            ) : (
              "No wallet connected"
            )}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-6 bg-gradient-to-r from-slate-600 to-slate-400 rounded-xl text-white shadow-lg text-center cursor-pointer"
            >
              <h2 className="text-xl font-semibold mb-2">Create Voting Room</h2>
              <p className="text-sm opacity-80">Host public or private elections</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-6 bg-gradient-to-r from-slate-500 to-slate-300 rounded-xl text-white shadow-lg text-center cursor-pointer"
            >
              <h2 className="text-xl font-semibold mb-2">View Results</h2>
              <p className="text-sm opacity-80">Check real-time vote data</p>
            </motion.div>
          </div>
        </motion.div>
      </GridBackgroundDemo>
    </>
  );
}
