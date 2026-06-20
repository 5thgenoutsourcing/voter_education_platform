"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Bot,
  Send,
  Sparkles,
  User,
  Plus,
  MessageSquare,
  Trash2,
  PanelLeftClose,
  PanelLeft,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  createdAt: string;
  updatedAt: string;
}

const suggestedQuestions = [
  "What are the 6 ballot papers in Kenya's election?",
  "How does the presidential runoff election work?",
  "What are my constitutional rights as a voter?",
  "Explain devolution in Kenya",
  "How do I check my polling station?",
  "What is the role of a Women Representative?",
];

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  const now = new Date();
  const diff = now.getTime() - d.getTime();
  if (diff < 86400000) return "Today";
  if (diff < 172800000) return "Yesterday";
  return d.toLocaleDateString("en-KE", { month: "short", day: "numeric" });
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSentMessage, setHasSentMessage] = useState(false);
  const [streamingContent, setStreamingContent] = useState("");
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [sessionsLoading, setSessionsLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const isNearBottom = useRef(true);

  const fetchSessions = useCallback(async () => {
    try {
      setSessionsLoading(true);
      const res = await fetch("/api/chat/sessions");
      if (res.ok) {
        const data = await res.json();
        setSessions(data);
      }
    } catch {
      // silent
    } finally {
      setSessionsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSessions();
  }, [fetchSessions]);

  const scrollToBottom = useCallback(
    (force = false) => {
      if (!force && !isNearBottom.current) return;
      messagesEndRef.current?.scrollIntoView({ behavior: "instant" });
    },
    []
  );

  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container) return;
    const handleScroll = () => {
      const threshold = 100;
      isNearBottom.current =
        container.scrollHeight - container.scrollTop - container.clientHeight <
        threshold;
    };
    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  async function sendMessage(content: string) {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: content.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    isNearBottom.current = true;
    setInput("");
    setError("");
    setIsLoading(true);
    setStreamingContent("");

    const controller = new AbortController();
    abortControllerRef.current = controller;

    const updatedMessages = [...messages, userMessage];

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          sessionId: activeSessionId,
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        if (response.status === 401) {
          setError("Please sign in to use the chat.");
        } else {
          setError("Failed to get a response. Please try again.");
        }
        setIsLoading(false);
        return;
      }

      const reader = response.body?.getReader();
      if (!reader) {
        setError("No response stream available.");
        setIsLoading(false);
        return;
      }

      const decoder = new TextDecoder();
      let fullContent = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        fullContent += chunk;
        setStreamingContent(fullContent);
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: fullContent,
      };

      const finalMessages = [...updatedMessages, assistantMessage];
      setMessages(finalMessages);
      setStreamingContent("");

      await fetchSessions();

      if (!activeSessionId) {
        try {
          const title =
            content.trim().slice(0, 60) + (content.trim().length > 60 ? "..." : "");
          const createRes = await fetch("/api/chat/sessions", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, messages: finalMessages }),
          });
          if (createRes.ok) {
            const created = await createRes.json();
            setActiveSessionId(created.id);
            await fetchSessions();
          }
        } catch {
          // silent
        }
      }
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
      abortControllerRef.current = null;
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    setHasSentMessage(true);
    sendMessage(input);
  }

  function handleSuggestionClick(question: string) {
    setHasSentMessage(true);
    sendMessage(question);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  }

  async function loadSession(session: ChatSession) {
    setActiveSessionId(session.id);
    setMessages(session.messages || []);
    setHasSentMessage(true);
    setError("");
    setStreamingContent("");
  }

  function startNewChat() {
    setActiveSessionId(null);
    setMessages([]);
    setHasSentMessage(false);
    setError("");
    setStreamingContent("");
  }

  async function deleteSession(sessionId: string, e: React.MouseEvent) {
    e.stopPropagation();
    try {
      setDeletingId(sessionId);
      const res = await fetch(`/api/chat/sessions/${sessionId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setSessions((prev) => prev.filter((s) => s.id !== sessionId));
        if (activeSessionId === sessionId) {
          startNewChat();
        }
      }
    } catch {
      // silent
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="flex h-[calc(100vh-140px)] lg:h-[calc(100vh-130px)] -mx-6 -my-6">
      {/* Sidebar */}
      <AnimatePresence initial={false}>
        {sidebarOpen && (
          <motion.aside
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 280, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="hidden lg:flex flex-col shrink-0 border-r border-white/[0.06] bg-[#0a0a0f]/50 overflow-hidden"
          >
            <div className="p-3 border-b border-white/[0.06]">
              <button
                onClick={startNewChat}
                className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm text-white/80 bg-white/[0.05] border border-white/[0.08] hover:bg-white/[0.08] transition-colors"
              >
                <Plus className="h-4 w-4" />
                New Chat
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-1 sidebar-scroll">
              {sessionsLoading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-5 w-5 text-white/20 animate-spin" />
                </div>
              ) : sessions.length === 0 ? (
                <div className="text-center py-8 px-4">
                  <MessageSquare className="h-6 w-6 text-white/10 mx-auto mb-2" />
                  <p className="text-white/25 text-xs">No previous chats</p>
                </div>
              ) : (
                sessions.map((session) => (
                  <button
                    key={session.id}
                    onClick={() => loadSession(session)}
                    className={cn(
                      "w-full flex items-start gap-2.5 px-3 py-2.5 rounded-xl text-left transition-all duration-200 group",
                      activeSessionId === session.id
                        ? "bg-white/[0.08] border border-white/[0.1]"
                        : "hover:bg-white/[0.04] border border-transparent"
                    )}
                  >
                    <MessageSquare
                      className={cn(
                        "h-4 w-4 mt-0.5 shrink-0",
                        activeSessionId === session.id
                          ? "text-[#C8A951]"
                          : "text-white/20"
                      )}
                    />
                    <div className="flex-1 min-w-0">
                      <p
                        className={cn(
                          "text-xs truncate",
                          activeSessionId === session.id
                            ? "text-white/80 font-medium"
                            : "text-white/50"
                        )}
                      >
                        {session.title || "New Chat"}
                      </p>
                      <p className="text-[10px] text-white/20 mt-0.5">
                        {formatDate(session.updatedAt)}
                      </p>
                    </div>
                    <button
                      onClick={(e) => deleteSession(session.id, e)}
                      className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-[#D62828]/10 transition-all -mr-1"
                      aria-label="Delete chat"
                    >
                      {deletingId === session.id ? (
                        <Loader2 className="h-3 w-3 text-white/30 animate-spin" />
                      ) : (
                        <Trash2 className="h-3 w-3 text-white/20 hover:text-[#D62828]" />
                      )}
                    </button>
                  </button>
                ))
              )}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0 px-4 sm:px-6">
        {/* Chat header */}
        <div className="flex items-center gap-3 pb-4 pt-2 shrink-0">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="hidden lg:flex p-2 -ml-2 rounded-lg text-white/40 hover:text-white/70 hover:bg-white/[0.04] transition-colors"
            aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
          >
            {sidebarOpen ? (
              <PanelLeftClose className="h-4 w-4" />
            ) : (
              <PanelLeft className="h-4 w-4" />
            )}
          </button>
          <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-[#2A9D8F]/20 text-[#2A9D8F] shrink-0">
            <Bot className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h2 className="text-lg font-bold text-white truncate">
              Ask Elimu
            </h2>
            <p className="text-white/40 text-xs truncate">
              Your AI voter education assistant
            </p>
          </div>
        </div>

        {/* Messages */}
        <div
          ref={messagesContainerRef}
          className="flex-1 overflow-y-auto pb-4 space-y-4 scrollbar-hide"
        >
          {messages.length === 0 && !isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-12"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="inline-flex mb-6"
              >
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-[#2A9D8F]/10 border border-[#2A9D8F]/20">
                  <Bot className="h-8 w-8 text-[#2A9D8F]" />
                </div>
              </motion.div>
              <p className="text-white/50 text-sm">
                Start a conversation with Elimu — ask about elections, candidates,
                or the voting process.
              </p>
            </motion.div>
          )}

          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className={cn(
                  "flex",
                  msg.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                <div
                  className={cn(
                    "flex items-end gap-2 max-w-[85%] sm:max-w-[75%]",
                    msg.role === "user" && "flex-row-reverse"
                  )}
                >
                  <div
                    className={cn(
                      "w-7 h-7 rounded-full flex items-center justify-center shrink-0",
                      msg.role === "user"
                        ? "bg-gradient-to-br from-[#D62828] to-[#C8A951]"
                        : "bg-[#2A9D8F]/20"
                    )}
                  >
                    {msg.role === "user" ? (
                      <User className="h-3.5 w-3.5 text-white" />
                    ) : (
                      <Bot className="h-3.5 w-3.5 text-[#2A9D8F]" />
                    )}
                  </div>
                  <div
                    className={cn(
                      "px-4 py-2.5 rounded-2xl",
                      msg.role === "user"
                        ? "bg-[#006400] text-white rounded-br-md"
                        : "backdrop-blur-2xl bg-white/[0.04] border border-white/[0.08] text-white/80 rounded-bl-md"
                    )}
                  >
                    <p className="text-sm whitespace-pre-wrap leading-relaxed">
                      {msg.content}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-end gap-2"
            >
              <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 bg-[#2A9D8F]/20">
                <Bot className="h-3.5 w-3.5 text-[#2A9D8F]" />
              </div>
              <div
                className={cn(
                  "px-4 py-2.5 rounded-2xl rounded-bl-md",
                  "backdrop-blur-2xl bg-white/[0.04] border border-white/[0.08]"
                )}
              >
                {streamingContent ? (
                  <p className="text-sm whitespace-pre-wrap leading-relaxed text-white/80">
                    {streamingContent}
                  </p>
                ) : (
                  <div className="flex gap-1.5">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-2 h-2 rounded-full bg-white/30"
                        animate={{ y: [0, -4, 0] }}
                        transition={{
                          duration: 0.6,
                          repeat: Infinity,
                          delay: i * 0.15,
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-3 px-4 rounded-xl bg-[#D62828]/10 border border-[#D62828]/20"
            >
              <p className="text-[#D62828] text-sm">{error}</p>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested questions */}
        {!hasSentMessage && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-4 shrink-0"
          >
            <p className="text-white/30 text-xs mb-3 uppercase tracking-wider">
              Suggested questions
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {suggestedQuestions.map((question, i) => (
                <button
                  key={i}
                  onClick={() => handleSuggestionClick(question)}
                  className={cn(
                    "text-left px-4 py-2.5 rounded-xl text-xs transition-all duration-200",
                    "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]",
                    "hover:bg-white/[0.06] hover:border-white/[0.15]",
                    "text-white/60 hover:text-white"
                  )}
                >
                  <div className="flex items-start gap-2">
                    <Sparkles className="h-3.5 w-3.5 text-[#C8A951] shrink-0 mt-0.5" />
                    <span className="line-clamp-2">{question}</span>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Input */}
        <form onSubmit={handleSubmit} className="flex items-end gap-3 shrink-0 pb-2">
          <div
            className={cn(
              "flex-1 flex items-center px-4 py-2 rounded-2xl transition-all duration-300",
              "backdrop-blur-2xl bg-white/[0.04] border border-white/[0.08]",
              "focus-within:border-[#C8A951]/40 focus-within:ring-2 focus-within:ring-[#C8A951]/10"
            )}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about elections, candidates, rights..."
              className={cn(
                "flex-1 bg-transparent text-sm text-white placeholder:text-white/25",
                "focus:outline-none py-1.5"
              )}
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className={cn(
                "p-1.5 rounded-lg transition-all duration-200 ml-2 shrink-0",
                input.trim() && !isLoading
                  ? "bg-[#006400] text-white hover:bg-[#007a00]"
                  : "text-white/20 cursor-not-allowed"
              )}
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
