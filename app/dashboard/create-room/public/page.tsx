"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "../../../../components/ui/Button";
import { Progress } from "../../../../components/ui/progress";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { useWallet } from "@solana/wallet-adapter-react";
import { cn } from "../../../../lib/utils";
import "@solana/wallet-adapter-react-ui/styles.css";

export default function PublicRoomPage() {
  const { connected, publicKey } = useWallet();

  const [tokenReceived, setTokenReceived] = useState(false);
  const [votedCandidate, setVotedCandidate] = useState<string | null>(null);
  const [candidates, setCandidates] = useState([
    {
      id: "1",
      name: "Aarav Mehta",
      img: "https://i.pravatar.cc/300?img=12",
      video: "dQw4w9WgXcQ",
      votes: 12,
    },
    {
      id: "2",
      name: "Priya Sharma",
      img: "https://i.pravatar.cc/300?img=56",
      video: "3JZ_D3ELwOQ",
      votes: 18,
    },
    {
      id: "3",
      name: "Rohan Gupta",
      img: "https://i.pravatar.cc/300?img=65",
      video: "tgbNymZ7vqY",
      votes: 9,
    },
  ]);

  useEffect(() => {
    if (connected && !tokenReceived) {
      const t = setTimeout(() => setTokenReceived(true), 1500);
      return () => clearTimeout(t);
    }
  }, [connected]);

  const castVote = (id: string) => {
    if (!connected) {
      alert("⚠ Connect your wallet first!");
      return;
    }
    if (!tokenReceived) {
      alert("⏳ Your CryOte token has not arrived yet!");
      return;
    }
    if (votedCandidate) {
      alert("✅ You already voted!");
      return;
    }

    setVotedCandidate(id);
    setCandidates(prev =>
      prev.map(c => (c.id === id ? { ...c, votes: c.votes + 1 } : c))
    );

    alert("🗳️ Vote successfully cast!");
  };

  return (
    <div className="min-h-screen bg-black text-white px-6 py-10 flex flex-col items-center">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl lg:text-6xl font-extrabold text-center bg-gradient-to-r from-indigo-400 to-fuchsia-400 text-transparent bg-clip-text"
      >
        CU Presidential Election 2025 🎓
      </motion.h1>

      <p className="text-gray-400 mt-3 text-center">
        Blockchain-secured voting powered by Solana ⚡
      </p>

      {/* Wallet Box */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-10 bg-gray-900/70 border border-gray-700 px-8 py-6 rounded-2xl text-center"
      >
        <WalletMultiButton />
        {connected && (
          <p className="mt-3 text-sm text-indigo-400">
            {tokenReceived
              ? "🎉 You received 1 CryOte token!"
              : "⏳ Issuing your voter token..."}
          </p>
        )}
        {connected && (
          <p className="mt-1 text-gray-500 text-xs">
            {publicKey?.toString().slice(0, 6)}...
            {publicKey?.toString().slice(-4)}
          </p>
        )}
      </motion.div>

      {/* Candidates */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-14 w-full max-w-6xl">
        {candidates.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
            className={cn(
              "p-6 rounded-2xl border bg-gray-900/50 transition-all hover:shadow-xl",
              votedCandidate === c.id
                ? "border-green-500 shadow-green-500/30"
                : "border-gray-700 hover:border-indigo-500"
            )}
          >
            <img
              src={c.img}
              className="w-full rounded-xl object-cover h-48 mb-4"
              alt={c.name}
            />
            <h3 className="font-bold text-xl text-center mb-3">{c.name}</h3>

            <div className="rounded-lg overflow-hidden mb-4">
              <iframe
                width="100%"
                height="200"
                src={`https://www.youtube.com/embed/${c.video}`}
                allowFullScreen
              />
            </div>

            <div className="flex justify-between items-center mb-3">
              <span className="text-gray-400 text-sm">
                Votes: {c.votes}
              </span>
              <Progress value={(c.votes / 50) * 100} />
            </div>

            <Button
              onClick={() => castVote(c.id)}
              disabled={!!votedCandidate}
              className={cn(
                "w-full",
                votedCandidate === c.id
                  ? "bg-green-600"
                  : "bg-indigo-600 hover:bg-indigo-700"
              )}
            >
              {votedCandidate === c.id ? "✅ Voted" : "Cast Vote"}
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
