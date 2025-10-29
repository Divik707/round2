"use client";

import React, { useState, useEffect } from "react";
import { Label } from "../../components/ui/label";
import { Input } from "../../components/ui/input";
import { cn } from "../../lib/utils";
import { motion } from "framer-motion";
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
      {/* Radial gradient fade */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black"></div>
      <div className="relative z-20 w-full max-w-md px-6">{children}</div>
    </div>
  );
}

/* -------------------------------
   Custom Cursor Component (Hand Pointer)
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
   Signup Page Component (Default Export)
-------------------------------- */
export default function SignupPage() {
  const { publicKey } = useWallet();
  const walletAddress = publicKey ? publicKey.toBase58() : null;

  return (
    <>
      <CustomCursor walletAddress={walletAddress} />
      <GridBackgroundDemo>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-neutral-300 dark:border-neutral-700 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl p-8 shadow-2xl"
        >
          <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-slate-100 to-slate-500 bg-clip-text text-transparent mb-8">
            Create Your Account
          </h2>

          <form className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Username</Label>
              <Input id="name" type="text" placeholder="username" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="••••••••" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="identity">Identity</Label>
              <Input id="identity" type="text" placeholder="Aadhar Card Number" />
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full mt-4 rounded-lg bg-gradient-to-r from-slate-600 to-slate-400 py-2 text-white font-semibold shadow-md transition-all duration-300 hover:shadow-lg hover:shadow-slate-400/40 cursor-pointer"
            >
              Sign Up
            </motion.button>
          </form>

          <p className="mt-6 text-center text-sm text-neutral-500">
            Already have an account?{" "}
            <a href="/signin" className="text-slate-100 hover:text-slate-300 font-medium">
              Sign in
            </a>
          </p>
        </motion.div>
      </GridBackgroundDemo>
    </>
  );
}
