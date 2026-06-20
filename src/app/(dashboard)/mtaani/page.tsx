"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, User, Clock, MapPin, Plus, X, ArrowUpRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { counties } from "@/lib/data/counties";

interface Post {
  id: string;
  author: string;
  county: string;
  content: string;
  timestamp: string;
  replies: number;
}

function SkeletonPosts() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className={cn(
            "p-5 rounded-2xl animate-pulse",
            "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]"
          )}
        >
          <div className="flex items-start gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-white/[0.06]" />
            <div className="flex-1">
              <div className="h-4 w-32 bg-white/[0.06] rounded mb-2" />
              <div className="h-3 w-20 bg-white/[0.04] rounded" />
            </div>
          </div>
          <div className="space-y-2 mb-3">
            <div className="h-3 w-full bg-white/[0.03] rounded" />
            <div className="h-3 w-4/5 bg-white/[0.03] rounded" />
          </div>
          <div className="h-3 w-24 bg-white/[0.04] rounded" />
        </div>
      ))}
    </div>
  );
}

export default function MtaaniPage() {
  const [selectedCounty, setSelectedCounty] = useState("All Counties");
  const [showNewPost, setShowNewPost] = useState(false);
  const [newPostContent, setNewPostContent] = useState("");
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [posting, setPosting] = useState(false);
  const [postError, setPostError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchPosts() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch("/api/mtaani");
        if (!res.ok) throw new Error("Failed to load discussions");
        const data = await res.json();
        setPosts(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load community discussions");
      } finally {
        setLoading(false);
      }
    }
    fetchPosts();
  }, []);

  const filteredPosts = useMemo(() => {
    if (selectedCounty === "All Counties") return posts;
    return posts.filter((p) => p.county === selectedCounty);
  }, [selectedCounty, posts]);

  const handleNewPost = async () => {
    if (!newPostContent.trim()) return;

    setPosting(true);
    setPostError(null);

    try {
      const res = await fetch("/api/mtaani", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: newPostContent.trim(),
          county: selectedCounty === "All Counties" ? "Nairobi City" : selectedCounty,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "Failed to post discussion");
      }

      const newPost = await res.json();
      setPosts([newPost, ...posts]);
      setNewPostContent("");
      setShowNewPost(false);
    } catch (err) {
      setPostError(err instanceof Error ? err.message : "Failed to post. Please try again.");
    } finally {
      setPosting(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Mtaani — Community Forums</h1>
        <p className="text-white/40">
          Connect with fellow voters in your county. Ask questions, share information, and discuss election preparedness.
        </p>
      </div>

      <div className={cn(
        "p-5 rounded-2xl flex flex-col sm:flex-row gap-4 items-center",
        "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] shadow-2xl"
      )}>
        <div className="flex-1 w-full sm:w-auto">
          <select
            value={selectedCounty}
            onChange={(e) => setSelectedCounty(e.target.value)}
            className={cn(
              "w-full sm:w-auto px-4 py-3 rounded-xl text-white/80 text-sm appearance-none cursor-pointer",
              "bg-white/[0.05] border border-white/[0.08]",
              "focus:outline-none focus:border-[#C8A951]/50 transition-all"
            )}
          >
            <option value="All Counties" className="bg-[#1a1a2e]">All Counties</option>
            {counties.map((c) => (
              <option key={c.id} value={c.name} className="bg-[#1a1a2e]">{c.name}</option>
            ))}
          </select>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowNewPost(true)}
          className={cn(
            "px-5 py-3 rounded-xl text-sm font-medium flex items-center gap-2 shrink-0",
            "bg-[#C8A951] text-black hover:bg-[#D4B55D] transition-colors"
          )}
        >
          <Plus className="w-4 h-4" /> New Discussion
        </motion.button>
      </div>

      <AnimatePresence>
        {showNewPost && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className={cn(
              "p-5 rounded-2xl",
              "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] shadow-2xl"
            )}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-white font-medium">New Discussion</h3>
                <button onClick={() => setShowNewPost(false)}>
                  <X className="w-5 h-5 text-white/40 hover:text-white/70" />
                </button>
              </div>
              <textarea
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                placeholder="Share your question or election-related discussion..."
                rows={4}
                className={cn(
                  "w-full px-4 py-3 rounded-xl text-white text-sm placeholder:text-white/30 resize-none",
                  "bg-white/[0.05] border border-white/[0.08]",
                  "focus:outline-none focus:border-[#C8A951]/50 transition-all"
                )}
              />
              <AnimatePresence>
                {postError && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-red-400 text-sm mt-2"
                  >
                    {postError}
                  </motion.p>
                )}
              </AnimatePresence>
              <div className="flex justify-end mt-3">
                <button
                  onClick={handleNewPost}
                  disabled={!newPostContent.trim() || posting}
                  className={cn(
                    "px-5 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2",
                    "bg-[#C8A951] text-black hover:bg-[#D4B55D] transition-colors",
                    "disabled:opacity-30 disabled:cursor-not-allowed"
                  )}
                >
                  {posting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Posting...
                    </>
                  ) : (
                    "Post Discussion"
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-4">
        {loading ? (
          <SkeletonPosts />
        ) : error ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "p-12 text-center rounded-2xl",
              "backdrop-blur-2xl bg-red-500/5 border border-red-500/20"
            )}
          >
            <MessageSquare className="w-14 h-14 text-red-400/20 mx-auto mb-4" />
            <p className="text-red-400 font-medium mb-2">Failed to load discussions</p>
            <p className="text-white/40 text-sm mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-xl text-sm bg-white/[0.05] border border-white/[0.1] text-white/60 hover:bg-white/[0.08] transition-colors"
            >
              Retry
            </button>
          </motion.div>
        ) : filteredPosts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "p-12 text-center rounded-2xl",
              "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]"
            )}
          >
            <MessageSquare className="w-14 h-14 text-white/10 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-white/60 mb-2">
              No discussions yet in your area
            </h3>
            <p className="text-white/30 text-sm max-w-md mx-auto">
              Start the conversation! Be the first to post about election preparedness in{" "}
              {selectedCounty === "All Counties" ? "your county" : selectedCounty}.
            </p>
          </motion.div>
        ) : (
          filteredPosts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={cn(
                "p-5 rounded-2xl transition-all duration-300",
                "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]",
                "hover:border-white/[0.15] shadow-2xl"
              )}
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C8A951]/20 to-[#1D3557]/40 border border-white/10 flex items-center justify-center shrink-0">
                  <User className="w-5 h-5 text-[#C8A951]/60" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-white font-medium text-sm">{post.author}</span>
                    <span className="text-white/20 text-xs">·</span>
                    <span className="text-white/30 text-xs flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {post.timestamp}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs text-[#C8A951]/60">
                    <MapPin className="w-3 h-3" /> {post.county}
                  </span>
                </div>
              </div>

              <p className="text-white/70 text-sm leading-relaxed mb-3">
                {post.content}
              </p>

              <div className="flex items-center gap-3">
                <span className="text-xs text-white/30 flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5" />
                  {post.replies} replies
                </span>
                <button className="text-xs text-[#C8A951]/60 hover:text-[#C8A951] transition-colors flex items-center gap-1">
                  Reply <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
