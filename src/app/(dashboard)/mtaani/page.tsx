"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, User, Clock, MapPin, Plus, X, ArrowUpRight } from "lucide-react";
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

const mockPosts: Post[] = [
  { id: "p-1", author: "Jane Muthoni", county: "Nairobi City", content: "Does anyone know the exact opening time for polling stations in Nairobi Central? I need to plan my day around voting.", timestamp: "2 hours ago", replies: 5 },
  { id: "p-2", author: "Peter Ochieng", county: "Nairobi City", content: "Just verified my voter registration via the IEBC SMS service. Sent my ID number to 70000 and got my polling station details instantly. Highly recommend everyone does this before election day!", timestamp: "5 hours ago", replies: 12 },
  { id: "p-3", author: "Fatuma Hassan", county: "Mombasa", content: "Are there any voter education forums happening in Mombasa this weekend? I want to learn more about the devolved positions — Governor vs Senator vs Women Rep.", timestamp: "1 day ago", replies: 3 },
  { id: "p-4", author: "Brian Kiprono", county: "Mombasa", content: "Mombasa residents: the IEBC will be at Mama Ngina Waterfront this Saturday for voter registration. Bring your original ID. Spread the word!", timestamp: "1 day ago", replies: 8 },
  { id: "p-5", author: "Achieng Nyaboke", county: "Kisumu", content: "I'm a first-time voter and I'm confused about the 6 ballot papers. Can someone explain the colour coding and what each one is for? Also, what happens if I mark the wrong box?", timestamp: "3 days ago", replies: 15 },
  { id: "p-6", author: "David Mbithi", county: "Kisumu", content: "Check out the IEBC voter education portal. They have sample ballot papers for each county so you can practice before election day. Very helpful for first-time voters.", timestamp: "4 days ago", replies: 6 },
  { id: "p-7", author: "Wanjiku Kamau", county: "Nairobi City", content: "Kaunti yangu: I want to understand — what exactly does a Women Representative do? How is that different from the MP? And do I vote for both?", timestamp: "5 days ago", replies: 9 },
  { id: "p-8", author: "Otieno Mboya", county: "Mombasa", content: "For those in Likoni: the ferry schedule on election day will be extended. County government has confirmed this. Plan your travel accordingly.", timestamp: "6 days ago", replies: 4 },
];

export default function MtaaniPage() {
  const [selectedCounty, setSelectedCounty] = useState("All Counties");
  const [showNewPost, setShowNewPost] = useState(false);
  const [newPostContent, setNewPostContent] = useState("");
  const [posts, setPosts] = useState(mockPosts);

  const filteredPosts = useMemo(() => {
    if (selectedCounty === "All Counties") return posts;
    return posts.filter((p) => p.county === selectedCounty);
  }, [selectedCounty, posts]);

  const handleNewPost = () => {
    if (!newPostContent.trim()) return;
    const newPost: Post = {
      id: `p-${Date.now()}`,
      author: "You",
      county: selectedCounty === "All Counties" ? "Nairobi City" : selectedCounty,
      content: newPostContent.trim(),
      timestamp: "Just now",
      replies: 0,
    };
    setPosts([newPost, ...posts]);
    setNewPostContent("");
    setShowNewPost(false);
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
              <div className="flex justify-end mt-3">
                <button
                  onClick={handleNewPost}
                  disabled={!newPostContent.trim()}
                  className={cn(
                    "px-5 py-2.5 rounded-xl text-sm font-medium",
                    "bg-[#C8A951] text-black hover:bg-[#D4B55D] transition-colors",
                    "disabled:opacity-30 disabled:cursor-not-allowed"
                  )}
                >
                  Post Discussion
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-4">
        {filteredPosts.length === 0 ? (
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
              Start the conversation! Be the first to post about election preparedness in {" "}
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
