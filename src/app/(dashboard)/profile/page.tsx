"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  User,
  Mail,
  Calendar,
  Phone,
  MapPin,
  Bell,
  Globe,
  Smartphone,
  MessageCircle,
  Trash2,
  Save,
  AlertTriangle,
  X,
} from "lucide-react";
import { useSession, signOut } from "@/lib/auth-client";
import { counties } from "@/lib/data/counties";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const { data: session } = useSession();

  const [name, setName] = useState(session?.user?.name ?? "");
  const [email, setEmail] = useState(session?.user?.email ?? "");
  const [phone, setPhone] = useState("");
  const [county, setCounty] = useState("");
  const [constituency, setConstituency] = useState("");
  const [ward, setWard] = useState("");
  const [language, setLanguage] = useState("en");
  const [smsReminders, setSmsReminders] = useState(false);
  const [whatsappReminders, setWhatsappReminders] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const userInitial = session?.user?.name?.charAt(0) ?? "U";
  const joinDate = "March 2026";

  async function handleSave() {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsSaving(false);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-3xl mx-auto space-y-8"
    >
      {/* Profile header */}
      <div
        className={cn(
          "p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6",
          "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl shadow-2xl"
        )}
      >
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#D62828] to-[#C8A951] flex items-center justify-center text-2xl font-bold text-white shrink-0">
          {userInitial}
        </div>
        <div className="text-center sm:text-left">
          <h3 className="text-xl font-bold text-white">{name || "Learner"}</h3>
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 mt-2">
            <span className="flex items-center gap-1.5 text-white/40 text-sm">
              <Mail className="h-3.5 w-3.5" />
              {email || "No email"}
            </span>
            <span className="flex items-center gap-1.5 text-white/40 text-sm">
              <Calendar className="h-3.5 w-3.5" />
              Joined {joinDate}
            </span>
          </div>
        </div>
      </div>

      {/* Edit form */}
      <div
        className={cn(
          "p-6 sm:p-8",
          "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl shadow-2xl"
        )}
      >
        <h4 className="text-lg font-bold text-white mb-6">
          Edit Profile
        </h4>

        <div className="space-y-5">
          <div>
            <label
              htmlFor="profile-name"
              className="block text-sm font-medium text-white/60 mb-2"
            >
              Full Name
            </label>
            <input
              id="profile-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={cn(
                "w-full px-4 py-3 rounded-xl text-sm text-white placeholder:text-white/25",
                "bg-white/[0.04] border border-white/[0.08]",
                "focus:outline-none focus:border-[#C8A951]/40 focus:ring-2 focus:ring-[#C8A951]/10",
                "transition-all duration-300"
              )}
            />
          </div>

          <div>
            <label
              htmlFor="profile-phone"
              className="block text-sm font-medium text-white/60 mb-2"
            >
              Phone Number
            </label>
            <div className="relative">
              <input
                id="profile-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+254 700 000 000"
                className={cn(
                  "w-full px-4 py-3 rounded-xl text-sm text-white placeholder:text-white/25",
                  "bg-white/[0.04] border border-white/[0.08]",
                  "focus:outline-none focus:border-[#C8A951]/40 focus:ring-2 focus:ring-[#C8A951]/10",
                  "transition-all duration-300"
                )}
              />
              <Phone className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/20" />
            </div>
          </div>

          <div>
            <label
              htmlFor="profile-county"
              className="block text-sm font-medium text-white/60 mb-2"
            >
              County
            </label>
            <div className="relative">
              <select
                id="profile-county"
                value={county}
                onChange={(e) => setCounty(e.target.value)}
                className={cn(
                  "w-full px-4 py-3 rounded-xl text-sm text-white appearance-none",
                  "bg-white/[0.04] border border-white/[0.08]",
                  "focus:outline-none focus:border-[#C8A951]/40 focus:ring-2 focus:ring-[#C8A951]/10",
                  "transition-all duration-300",
                  !county && "text-white/25"
                )}
              >
                <option value="" disabled className="bg-[#0a0a0f] text-white/50">
                  Select your county
                </option>
                {counties.map((c) => (
                  <option
                    key={c.id}
                    value={c.id}
                    className="bg-[#0a0a0f] text-white"
                  >
                    {c.name}
                  </option>
                ))}
              </select>
              <MapPin className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/20 pointer-events-none" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="profile-constituency"
                className="block text-sm font-medium text-white/60 mb-2"
              >
                Constituency
              </label>
              <input
                id="profile-constituency"
                type="text"
                value={constituency}
                onChange={(e) => setConstituency(e.target.value)}
                placeholder="Your constituency"
                className={cn(
                  "w-full px-4 py-3 rounded-xl text-sm text-white placeholder:text-white/25",
                  "bg-white/[0.04] border border-white/[0.08]",
                  "focus:outline-none focus:border-[#C8A951]/40 focus:ring-2 focus:ring-[#C8A951]/10",
                  "transition-all duration-300"
                )}
              />
            </div>
            <div>
              <label
                htmlFor="profile-ward"
                className="block text-sm font-medium text-white/60 mb-2"
              >
                Ward
              </label>
              <input
                id="profile-ward"
                type="text"
                value={ward}
                onChange={(e) => setWard(e.target.value)}
                placeholder="Your ward"
                className={cn(
                  "w-full px-4 py-3 rounded-xl text-sm text-white placeholder:text-white/25",
                  "bg-white/[0.04] border border-white/[0.08]",
                  "focus:outline-none focus:border-[#C8A951]/40 focus:ring-2 focus:ring-[#C8A951]/10",
                  "transition-all duration-300"
                )}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Preferences */}
      <div
        className={cn(
          "p-6 sm:p-8",
          "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl shadow-2xl"
        )}
      >
        <h4 className="text-lg font-bold text-white mb-6">Preferences</h4>

        <div className="space-y-5">
          {/* Language */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#C8A951]/10 text-[#C8A951]">
                <Globe className="h-5 w-5" />
              </div>
              <div>
                <p className="text-white font-medium text-sm">Language</p>
                <p className="text-white/40 text-xs">
                  Choose your preferred language for content
                </p>
              </div>
            </div>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className={cn(
                "px-3 py-2 rounded-xl text-sm text-white appearance-none",
                "bg-white/[0.04] border border-white/[0.08]",
                "focus:outline-none focus:border-[#C8A951]/40",
                "transition-all duration-300"
              )}
            >
              <option value="en" className="bg-[#0a0a0f]">
                English
              </option>
              <option value="sw" className="bg-[#0a0a0f]">
                Kiswahili
              </option>
            </select>
          </div>

          <hr className="border-white/[0.06]" />

          {/* Notifications */}
          <div>
            <p className="text-sm font-medium text-white/60 mb-3 flex items-center gap-2">
              <Bell className="h-4 w-4" />
              Notifications
            </p>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Smartphone className="h-4 w-4 text-white/40" />
                  <div>
                    <p className="text-white text-sm font-medium">
                      SMS Reminders
                    </p>
                    <p className="text-white/40 text-xs">
                      Get election date reminders via SMS
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSmsReminders(!smsReminders)}
                  className={cn(
                    "relative w-11 h-6 rounded-full transition-colors duration-300",
                    smsReminders ? "bg-[#006400]" : "bg-white/[0.08]"
                  )}
                >
                  <motion.div
                    className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm"
                    animate={{ left: smsReminders ? "1.5rem" : "0.25rem" }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <MessageCircle className="h-4 w-4 text-white/40" />
                  <div>
                    <p className="text-white text-sm font-medium">
                      WhatsApp Reminders
                    </p>
                    <p className="text-white/40 text-xs">
                      Receive election updates via WhatsApp
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setWhatsappReminders(!whatsappReminders)}
                  className={cn(
                    "relative w-11 h-6 rounded-full transition-colors duration-300",
                    whatsappReminders ? "bg-[#006400]" : "bg-white/[0.08]"
                  )}
                >
                  <motion.div
                    className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm"
                    animate={{
                      left: whatsappReminders ? "1.5rem" : "0.25rem",
                    }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Connected accounts */}
      <div
        className={cn(
          "p-6 sm:p-8",
          "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl shadow-2xl"
        )}
      >
        <h4 className="text-lg font-bold text-white mb-6">
          Connected Accounts
        </h4>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <div>
              <p className="text-white text-sm font-medium">Google</p>
              <p className="text-white/40 text-xs">Connected</p>
            </div>
          </div>
          <span
            className={cn(
              "px-3 py-1 rounded-full text-xs font-medium",
              "bg-[#006400]/10 text-[#006400] border border-[#006400]/20"
            )}
          >
            Connected
          </span>
        </div>
      </div>

      {/* Save button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={isSaving}
          className={cn(
            "flex items-center gap-2 px-8 py-3 rounded-xl font-semibold text-sm text-white",
            "bg-[#006400] hover:bg-[#007a00]",
            "shadow-lg shadow-[#006400]/25 hover:shadow-[#006400]/40",
            "transition-all duration-300",
            "disabled:opacity-50 disabled:cursor-not-allowed"
          )}
        >
          {isSaving ? (
            <>
              <svg
                className="animate-spin h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              Saving...
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              Save Changes
            </>
          )}
        </button>
      </div>

      {/* Delete account */}
      <div
        className={cn(
          "p-6 sm:p-8 border border-[#D62828]/20 rounded-2xl",
          "backdrop-blur-2xl bg-[#D62828]/[0.02]"
        )}
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h4 className="text-white font-bold mb-1 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-[#D62828]" />
              Delete Account
            </h4>
            <p className="text-white/40 text-sm">
              Permanently remove your account and all data. This action cannot
              be undone.
            </p>
          </div>
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-[#D62828] border border-[#D62828]/20 hover:bg-[#D62828]/10 transition-colors"
          >
            <Trash2 className="h-4 w-4" />
            Delete Account
          </button>
        </div>
      </div>

      {/* Delete confirmation modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowDeleteConfirm(false)}
          />
          <div
            className={cn(
              "relative z-10 w-full max-w-md p-6 sm:p-8",
              "backdrop-blur-2xl bg-[#0a0a0f] border border-white/[0.08] rounded-2xl shadow-2xl"
            )}
          >
            <button
              onClick={() => setShowDeleteConfirm(false)}
              className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="text-center mb-6">
              <div className="w-14 h-14 rounded-full bg-[#D62828]/10 flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="h-7 w-7 text-[#D62828]" />
              </div>
              <h4 className="text-xl font-bold text-white mb-2">
                Delete Account?
              </h4>
              <p className="text-white/50 text-sm">
                This will permanently delete your account, learning progress,
                badges, and all associated data. This action cannot be undone.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className={cn(
                  "flex-1 py-3 rounded-xl text-sm font-medium",
                  "bg-white/[0.05] border border-white/[0.08] text-white",
                  "hover:bg-white/[0.08] transition-all"
                )}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowDeleteConfirm(false);
                  signOut();
                }}
                className={cn(
                  "flex-1 py-3 rounded-xl text-sm font-medium",
                  "bg-[#D62828] text-white",
                  "hover:bg-[#D62828]/90 transition-all"
                )}
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
