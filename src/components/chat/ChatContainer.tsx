"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, MessageCircle, HelpCircle, ThumbsUp, Vote, MapPin, FileQuestion } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ChatMessage } from "@/types";

const suggestedQuestions = [
  { icon: Vote, text: "How do I register to vote?" },
  { icon: MapPin, text: "Where is my polling station?" },
  { icon: FileQuestion, text: "What are the 6 ballot papers?" },
  { icon: ThumbsUp, text: "How to spot election fake news?" },
  { icon: HelpCircle, text: "What are my constitutional rights?" },
  { icon: MessageCircle, text: "How does devolution work?" },
];

interface ChatContainerProps {
  initialMessages?: ChatMessage[];
  onSendMessage?: (message: string) => Promise<void>;
  isLoading?: boolean;
}

export default function ChatContainer({
  initialMessages = [],
  onSendMessage,
  isLoading: externalLoading = false,
}: ChatContainerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const isLoading = externalLoading || loading;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    if (onSendMessage) {
      setLoading(true);
      try {
        await onSendMessage(text);
      } finally {
        setLoading(false);
      }
    } else {
      setLoading(true);
      await new Promise((r) => setTimeout(r, 1500));
      const assistantMsg: ChatMessage = {
        role: "assistant",
        content: "Thanks for your question! I'm here to help you understand Kenya's electoral process. What would you like to know more about?",
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setLoading(false);
    }
  };

  const handleSuggestedClick = (question: string) => {
    setInput(question);
    inputRef.current?.focus();
  };

  const isEmpty = messages.length === 0 && !isLoading;

  return (
    <div className="flex flex-col h-[700px] max-h-[80vh]">
      {isEmpty ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 flex flex-col items-center justify-center p-8 text-center"
        >
          <div className="w-20 h-20 rounded-full bg-[#C8A951]/10 border border-[#C8A951]/20 flex items-center justify-center mb-6">
            <MessageCircle className="w-10 h-10 text-[#C8A951]" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">
            Voter Education Assistant
          </h2>
          <p className="text-white/40 max-w-md mb-8">
            Ask me anything about Kenya&apos;s electoral process, your voting rights, polling stations, or the constitution.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg">
            {suggestedQuestions.map((q, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => handleSuggestedClick(q.text)}
                className={cn(
                  "flex items-center gap-3 p-3.5 rounded-xl text-left",
                  "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]",
                  "hover:border-[#C8A951]/30 hover:bg-white/[0.05]",
                  "transition-all duration-300 group"
                )}
              >
                <q.icon className="w-4 h-4 text-[#C8A951]/60 shrink-0 group-hover:text-[#C8A951] transition-colors" />
                <span className="text-sm text-white/60 group-hover:text-white/80 transition-colors">
                  {q.text}
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      ) : (
        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10, x: msg.role === "user" ? 20 : -20 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                transition={{ duration: 0.3 }}
                className={cn("flex", msg.role === "user" ? "justify-end" : "justify-start")}
              >
                <div
                  className={cn(
                    "max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed",
                    msg.role === "user"
                      ? "bg-[#C8A951]/10 border border-[#C8A951]/20 text-white/90 rounded-br-md"
                      : "backdrop-blur-2xl bg-white/[0.04] border border-white/[0.08] text-white/80 rounded-bl-md"
                  )}
                >
                  {msg.content}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="backdrop-blur-2xl bg-white/[0.04] border border-white/[0.08] p-4 rounded-2xl rounded-bl-md">
                <div className="flex gap-1.5">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 rounded-full bg-[#C8A951]/60"
                      animate={{ y: [0, -6, 0] }}
                      transition={{
                        duration: 0.6,
                        repeat: Infinity,
                        delay: i * 0.15,
                      }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>
      )}

      <div
        className={cn(
          "p-4 rounded-2xl mt-auto",
          "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]"
        )}
      >
        <div className="flex gap-3">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask about voting, IEBC, candidates..."
            className={cn(
              "flex-1 px-4 py-3 rounded-xl text-white text-sm placeholder:text-white/30",
              "bg-white/[0.05] border border-white/[0.08]",
              "focus:outline-none focus:border-[#C8A951]/50",
              "transition-all duration-200"
            )}
          />
          <motion.button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(
              "px-4 py-3 rounded-xl flex items-center gap-2 text-sm font-medium",
              "bg-[#C8A951] text-black",
              "hover:bg-[#D4B55D] transition-colors",
              "disabled:opacity-30 disabled:cursor-not-allowed"
            )}
          >
            <Send className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
