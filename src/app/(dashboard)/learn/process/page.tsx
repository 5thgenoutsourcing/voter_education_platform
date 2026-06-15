"use client";

import { motion } from "motion/react";
import VotingProcess from "@/components/education/VotingProcess";

export default function ProcessPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-4xl mx-auto"
    >
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-white">The Voting Process</h2>
        <p className="text-white/50 mt-2">
          From voter registration to the declaration of results — understand
          every step of Kenya&apos;s electoral process.
        </p>
      </div>

      <VotingProcess />
    </motion.div>
  );
}
