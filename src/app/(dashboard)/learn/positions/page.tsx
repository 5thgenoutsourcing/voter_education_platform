"use client";

import { motion } from "motion/react";
import { positions } from "@/lib/data/positions";
import PositionCard from "@/components/education/PositionCard";

export default function PositionsPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-5xl mx-auto space-y-8"
    >
      <div>
        <h2 className="text-3xl font-bold text-white">
          Electoral Positions in Kenya
        </h2>
        <p className="text-white/50 mt-2">
          Kenya&apos;s 2027 General Election features 6 ballot papers covering
          1,882 elective positions. Learn about each position below.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {positions.map((position, i) => (
          <motion.div
            key={position.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
          >
            <PositionCard position={position} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
