"use client";

import { forwardRef } from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";

type GlassCardProps = {
  hover?: boolean;
  glow?: boolean;
} & HTMLMotionProps<"div">;

const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ children, className, hover = false, glow = false, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        className={cn(
          "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl shadow-2xl shadow-black/20",
          hover && "transition-transform duration-300 hover:scale-[1.02]",
          glow &&
            "hover:border-[#C8A951]/40 hover:shadow-[0_0_30px_rgba(200,169,81,0.15)] transition-all duration-300",
          className,
        )}
        {...props}
      >
        {children}
      </motion.div>
    );
  },
);

GlassCard.displayName = "GlassCard";

export { GlassCard };
export type { GlassCardProps };
