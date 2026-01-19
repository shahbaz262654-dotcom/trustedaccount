import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { Button } from "./ui/button";
import { motion, AnimatePresence } from "motion/react";

export function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Chat Widget Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-lg shadow-emerald-500/30 transition-all hover:scale-105 hover:shadow-xl hover:shadow-emerald-500/40"
          >
            <MessageCircle className="h-6 w-6" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 w-[90vw] max-w-[380px] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0a0a0a] to-black shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-emerald-600 to-emerald-700 px-5 py-4">
              <div>
                <h3 className="font-semibold text-white">Secure Support</h3>
                <p className="text-xs text-emerald-100">Private & Confidential</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-1 text-white transition-colors hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="h-[400px] overflow-y-auto bg-[#0a0a0a] p-5">
              <div className="space-y-4">
                {/* Support Message */}
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500 text-sm font-semibold text-black">
                    S
                  </div>
                  <div className="max-w-[75%] rounded-2xl rounded-tl-sm border border-white/10 bg-white/5 px-4 py-3">
                    <p className="text-sm text-gray-300">
                      Welcome to TrustedAccounts support. How can we help you today?
                    </p>
                    <div className="mt-1 text-xs text-gray-500">Just now</div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="space-y-2 pt-2">
                  <p className="text-xs text-gray-500">Quick Actions:</p>
                  {[
                    "I have a question about an account",
                    "Help with transfer process",
                    "Escrow payment inquiry",
                  ].map((action, index) => (
                    <button
                      key={index}
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-left text-sm text-gray-300 transition-colors hover:border-emerald-500/30 hover:bg-white/10"
                    >
                      {action}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Input */}
            <div className="border-t border-white/10 bg-black/50 p-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type your message..."
                  className="flex-1 rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-emerald-500 focus:outline-none"
                />
                <Button
                  size="sm"
                  className="bg-emerald-500 text-black hover:bg-emerald-400"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}