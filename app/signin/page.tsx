"use client";
import React from "react";
import { Label } from "../../components/ui/label";
import { Input } from "../../components/ui/input";
import { cn } from "../../lib/utils";
import { motion } from "motion/react";

// Reuse the same Grid Background
export function GridBackgroundDemo({ children }: { children?: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center bg-white dark:bg-black overflow-hidden">
      <div
        className={cn(
          "absolute inset-0",
          "[background-size:40px_40px]",
          "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
          "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]",
        )}
      />
      {/* Radial gradient fade */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black"></div>
      <div className="relative z-20 w-full max-w-md px-6">{children}</div>
    </div>
  );
}

// Signin Page
export default function SigninPage() {
  return (
    <GridBackgroundDemo>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="rounded-2xl border border-neutral-300 dark:border-neutral-700 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl p-8 shadow-2xl"
      >
        <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-slate-100 to-slate-500 bg-clip-text text-transparent mb-8">
          Welcome Back
        </h2>

        <form className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input id="username" type="text" placeholder="Enter your username" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" placeholder="••••••••" />
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full mt-4 rounded-lg bg-gradient-to-r from-slate-600 to-slate-400 py-2 text-white font-semibold shadow-md transition-all duration-300 hover:shadow-lg hover:shadow-slate-400/40"
          >
            Sign In
          </motion.button>
        </form>

        <p className="mt-6 text-center text-sm text-neutral-500">
          Don’t have an account?{" "}
          <a
            href="/signup"
            className="text-slate-100 hover:text-slate-300 font-medium"
          >
            Sign up
          </a>
        </p>
      </motion.div>
    </GridBackgroundDemo>
  );
}
