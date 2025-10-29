"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Button } from "./Button";
import { Input } from "./input";
import { cn } from "../../lib/utils";

export default function CreateRoom() {
  const router = useRouter();
  const [roomType, setRoomType] = useState<"public" | "private" | null>(null);
  const [roomName, setRoomName] = useState("");
  const [password, setPassword] = useState("");

  const generatePassword = () => {
    const pass = Math.random().toString(36).slice(-8);
    setPassword(pass);
  };

  const handleContinue = () => {
    if (!roomName) {
      alert("Please enter a room name.");
      return;
    }

    if (roomType === "private") {
      if (!password) {
        alert("Please generate a password first.");
        return;
      }
      router.push(`/dashboard/create-room/private?name=${roomName}&password=${password}`);
    } else if (roomType === "public") {
      router.push(`/dashboard/create-room/public?name=${roomName}`);
    } else {
      alert("Please select room type.");
    }
  };

  return (
    <motion.div
      className="bg-gray-900/70 backdrop-blur-xl rounded-2xl border border-gray-700 shadow-lg p-6 w-full max-w-md mx-auto text-white"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-2xl font-semibold text-center mb-6 text-slate-300">
         Create a Room
      </h2>

      {/* Room Name Input */}
      <div className="mb-4">
        <label className="block text-gray-300 mb-2">Room Name</label>
        <Input
          type="text"
          placeholder="Enter your room name"
          className="bg-gray-800 text-white border-gray-700"
          value={roomName}
          onChange={(e) => setRoomName(e.target.value)}
        />
      </div>

      {/* Choose Room Type */}
      <div className="flex justify-center gap-6 my-6">
        <Button
          onClick={() => setRoomType("public")}
          className={cn(
            "px-6 py-2 rounded-xl transition-all",
            roomType === "public"
              ? "bg-green-600 hover:bg-green-700"
              : "bg-gray-700 hover:bg-gray-600"
          )}
        >
           Public Room
        </Button>

        <Button
          onClick={() => setRoomType("private")}
          className={cn(
            "px-6 py-2 rounded-xl transition-all",
            roomType === "private"
              ? "bg-pink-600 hover:bg-pink-700"
              : "bg-gray-700 hover:bg-gray-600"
          )}
        >
           Private Room
        </Button>
      </div>

      {/* Private Room Password */}
      <AnimatePresence>
        {roomType === "private" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="mt-4"
          >
            <label className="block text-gray-300 mb-2">
              Room Password (auto-generated)
            </label>
            <div className="flex items-center gap-2">
              <Input
                type="text"
                value={password}
                readOnly
                placeholder="Click Generate"
                className="bg-gray-800 text-white border-gray-700"
              />
              <Button
                onClick={generatePassword}
                className="bg-slate-600 hover:bg-slate-700"
              >
                Generate
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Continue Button */}
      <div className="mt-8 flex justify-center">
        <Button
          onClick={handleContinue}
          className="bg-slate-400 hover:bg-slate-500 px-6 py-2 rounded-xl text-black font-sans"
        >
           Continue
        </Button>
      </div>
    </motion.div>
  );
}
