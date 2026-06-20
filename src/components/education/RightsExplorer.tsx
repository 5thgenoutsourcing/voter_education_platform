"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Heart,
  Bird,
  Scale,
  Building2,
  Flag,
  Users,
  ChevronRight,
  ChevronLeft,
  ArrowLeft,
  CheckCircle2,
  Lightbulb,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Right, RightsCategory } from "@/types";

const iconMap: Record<string, LucideIcon> = {
  Heart,
  Bird,
  Scale,
  Building2,
  Flag,
  Users,
};

type ViewLevel = "categories" | "rights" | "detail";

interface Breadcrumb {
  label: string;
  level: ViewLevel;
  onClick: () => void;
}

function Breadcrumbs({ items }: { items: Breadcrumb[] }) {
  return (
    <nav
      className="flex items-center gap-2 text-sm mb-6"
      aria-label="Breadcrumb"
    >
      {items.map((item, i) => (
        <span key={item.label} className="flex items-center gap-2">
          {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-white/20" />}
          <button
            onClick={item.onClick}
            className={cn(
              "transition-colors",
              i === items.length - 1
                ? "text-white font-medium"
                : "text-white/40 hover:text-white/70",
            )}
          >
            {item.label}
          </button>
        </span>
      ))}
    </nav>
  );
}

function CategoryCard({
  category,
  onClick,
}: {
  category: RightsCategory;
  onClick: () => void;
}) {
  const Icon = iconMap[category.icon] || Heart;

  return (
    <motion.button
      onClick={onClick}
      layoutId={`category-${category.id}`}
      className={cn(
        "w-full text-left p-6 transition-all duration-300 group",
        "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl shadow-2xl",
        "hover:border-white/[0.2] hover:bg-white/[0.06] hover:scale-[1.02]",
      )}
      whileHover={{ scale: 1.02 }}
    >
      <div className="flex items-start gap-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
          style={{
            backgroundColor: `${category.color}20`,
            color: category.color,
          }}
        >
          <Icon className="h-6 w-6" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-semibold mb-1">{category.name}</h3>
          <p className="text-white/40 text-sm leading-relaxed line-clamp-2">
            {category.description}
          </p>
          <div className="flex items-center gap-2 mt-3">
            <span
              className="text-xs font-medium px-2 py-0.5 rounded-full"
              style={{
                backgroundColor: `${category.color}20`,
                color: category.color,
              }}
            >
              {category.rights.length} right
              {category.rights.length !== 1 ? "s" : ""}
            </span>
            <ChevronRight className="h-4 w-4 text-white/20 group-hover:text-white/50 transition-colors" />
          </div>
        </div>
      </div>
    </motion.button>
  );
}

function RightItem({
  right,
  color,
  onClick,
  index,
}: {
  right: Right;
  color: string;
  onClick: () => void;
  index: number;
}) {
  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className={cn(
        "w-full text-left p-5 transition-all duration-300 group",
        "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-xl",
        "hover:border-white/[0.15] hover:bg-white/[0.05]",
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1 min-w-0">
          <h4 className="text-white font-medium mb-1">{right.title}</h4>
          <p className="text-white/40 text-sm line-clamp-2">{right.summary}</p>
        </div>
        <ChevronRight className="h-4 w-4 text-white/20 ml-3 shrink-0 group-hover:text-white/50 transition-colors" />
      </div>
      <div className="mt-2">
        <span
          className="text-xs font-medium px-2 py-0.5 rounded-full"
          style={{ backgroundColor: `${color}20`, color }}
        >
          {right.article}
        </span>
      </div>
    </motion.button>
  );
}

function RightDetail({
  right,
  color,
  onBack,
}: {
  right: Right;
  color: string;
  onBack: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.3 }}
    >
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-white/50 hover:text-white/80 transition-colors mb-6 text-sm"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to rights list
      </button>

      <div
        className={cn(
          "p-6 sm:p-8",
          "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl shadow-2xl",
        )}
      >
        <div className="flex items-center gap-3 mb-2">
          <span
            className="text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider"
            style={{ backgroundColor: `${color}20`, color }}
          >
            {right.article}
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
          {right.title}
        </h2>

        <div className="prose prose-invert max-w-none">
          <div
            className={cn(
              "p-5 rounded-xl mb-8",
              "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]",
            )}
          >
            <h4 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-2">
              Full Constitutional Text
            </h4>
            <p className="text-white/70 leading-relaxed text-sm">
              {right.fullText}
            </p>
          </div>

          <div className="mb-8">
            <h4 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-3">
              Key Points
            </h4>
            <ul className="space-y-2">
              {right.keyPoints.map((point, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2
                    className="h-5 w-5 mt-0.5 shrink-0"
                    style={{ color }}
                  />
                  <span className="text-white/70 text-sm">{point}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-2 flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-[#C8A951]" />
              Practical Example
            </h4>
            <div
              className={cn(
                "p-4 rounded-xl",
                "bg-[#C8A951]/10 border border-[#C8A951]/20",
              )}
            >
              <p className="text-white/70 text-sm leading-relaxed">
                {right.practicalExample}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function CategoryCardSkeleton() {
  return (
    <div
      className={cn(
        "w-full p-6 animate-pulse",
        "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl",
      )}
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-white/[0.06] shrink-0" />
        <div className="flex-1 space-y-3">
          <div className="h-5 w-2/3 bg-white/[0.06] rounded" />
          <div className="h-4 w-full bg-white/[0.04] rounded" />
          <div className="h-4 w-5/6 bg-white/[0.04] rounded" />
        </div>
      </div>
    </div>
  );
}

export default function RightsExplorer() {
  const [viewLevel, setViewLevel] = useState<ViewLevel>("categories");
  const [selectedCategory, setSelectedCategory] =
    useState<RightsCategory | null>(null);
  const [selectedRight, setSelectedRight] = useState<Right | null>(null);
  const [categories, setCategories] = useState<RightsCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchRights() {
      try {
        const res = await fetch("/api/data/rights");
        if (!res.ok) {
          throw new Error(`Failed to fetch rights data (${res.status})`);
        }
        const data = await res.json();
        if (!cancelled) {
          setCategories(data.categories ?? []);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load rights data",
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchRights();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleCategoryClick = (category: RightsCategory) => {
    setSelectedCategory(category);
    setSelectedRight(null);
    setViewLevel("rights");
  };

  const handleRightClick = (right: Right) => {
    setSelectedRight(right);
    setViewLevel("detail");
  };

  const handleBackToCategories = () => {
    setSelectedCategory(null);
    setSelectedRight(null);
    setViewLevel("categories");
  };

  const handleBackToRights = () => {
    setSelectedRight(null);
    setViewLevel("rights");
  };

  const breadcrumbs: Breadcrumb[] = [
    {
      label: "Constitutional Rights",
      level: "categories",
      onClick: handleBackToCategories,
    },
  ];

  if (viewLevel !== "categories" && selectedCategory) {
    breadcrumbs.push({
      label: selectedCategory.name,
      level: "rights",
      onClick: handleBackToRights,
    });
  }

  if (viewLevel === "detail" && selectedRight) {
    breadcrumbs.push({
      label: selectedRight.title,
      level: "detail",
      onClick: () => {},
    });
  }

  return (
    <section className="py-12 px-6">
      <div className="max-w-4xl mx-auto">
        {viewLevel === "categories" && <Breadcrumbs items={breadcrumbs} />}

        {error && (
          <div
            className={cn(
              "text-center py-8 px-6 rounded-2xl mb-8",
              "bg-[#D62828]/10 border border-[#D62828]/20",
            )}
          >
            <p className="text-[#D62828] text-sm font-medium mb-2">
              Could not load rights data
            </p>
            <p className="text-white/40 text-xs">{error}</p>
          </div>
        )}

        <AnimatePresence mode="wait">
          {loading && viewLevel === "categories" && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="mb-8">
                <div className="h-8 w-64 bg-white/[0.06] rounded mb-3" />
                <div className="h-4 w-full max-w-md bg-white/[0.04] rounded" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <CategoryCardSkeleton />
                <CategoryCardSkeleton />
                <CategoryCardSkeleton />
              </div>
            </motion.div>
          )}

          {!loading && !error && viewLevel === "categories" && (
            <motion.div
              key="categories"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.25 }}
            >
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-white mb-2">
                  Explore Your Constitutional Rights
                </h2>
                <p className="text-white/50">
                  Kenya&apos;s Bill of Rights (Chapter 4) guarantees fundamental
                  rights and freedoms. Select a category below to learn more.
                </p>
              </div>

              {categories.length === 0 ? (
                <div
                  className={cn(
                    "text-center py-20",
                    "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl",
                  )}
                >
                  <p className="text-white/40">No rights data available.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {categories.map((category) => (
                    <CategoryCard
                      key={category.id}
                      category={category}
                      onClick={() => handleCategoryClick(category)}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {viewLevel === "rights" && selectedCategory && (
            <motion.div
              key={`rights-${selectedCategory.id}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.25 }}
            >
              <Breadcrumbs items={breadcrumbs} />
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-2">
                  {(() => {
                    const Icon = iconMap[selectedCategory.icon] || Heart;
                    return (
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{
                          backgroundColor: `${selectedCategory.color}20`,
                          color: selectedCategory.color,
                        }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                    );
                  })()}
                  <h2 className="text-2xl font-bold text-white">
                    {selectedCategory.name}
                  </h2>
                </div>
                <p className="text-white/50">{selectedCategory.description}</p>
              </div>

              {selectedCategory.rights.length === 0 ? (
                <div
                  className={cn(
                    "text-center py-16",
                    "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl",
                  )}
                >
                  <p className="text-white/40">
                    No rights listed in this category yet.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {selectedCategory.rights.map((right, i) => (
                    <RightItem
                      key={right.id}
                      right={right}
                      color={selectedCategory.color}
                      onClick={() => handleRightClick(right)}
                      index={i}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {viewLevel === "detail" && selectedRight && selectedCategory && (
            <RightDetail
              key={selectedRight.id}
              right={selectedRight}
              color={selectedCategory.color}
              onBack={handleBackToRights}
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
