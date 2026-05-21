import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, MessageCircle } from 'lucide-react';
import { useState } from 'react';

export function FloatingAIButton() {
  const [showChat, setShowChat] = useState(false);

  return (
    <>
      {/* Floating Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: 'spring' }}
        onClick={() => setShowChat(!showChat)}
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-gradient-to-br from-[#d4a59a] to-[#6b5b95] rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform group"
      >
        {showChat ? (
          <X className="w-7 h-7 text-white" />
        ) : (
          <>
            <Sparkles className="w-7 h-7 text-white" />
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-gradient-to-br from-[#d4a59a] to-[#6b5b95] rounded-full opacity-20"
            />
          </>
        )}
      </motion.button>

      {/* Mini Chat Widget */}
      <AnimatePresence>
        {showChat && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-28 right-8 z-50 w-96 bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-border overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#d4a59a] to-[#6b5b95] p-6 text-white">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold">AURA AI Stylist</h3>
                  <div className="flex items-center gap-2 text-xs text-white/80">
                    <div className="w-1.5 h-1.5 bg-green-300 rounded-full" />
                    <span>Online</span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-white/90">How can I help you style your look today?</p>
            </div>

            {/* Quick Actions */}
            <div className="p-6 space-y-3">
              <button className="w-full flex items-center gap-3 px-4 py-3 bg-[#f5f3ef] rounded-2xl hover:bg-[#e8d5d0] transition-all text-left group">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="text-xl">👗</span>
                </div>
                <div className="flex-1">
                  <div className="font-medium text-sm">Find an Outfit</div>
                  <div className="text-xs text-gray-500">Get personalized recommendations</div>
                </div>
              </button>

              <button className="w-full flex items-center gap-3 px-4 py-3 bg-[#f5f3ef] rounded-2xl hover:bg-[#e8d5d0] transition-all text-left group">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="text-xl">📸</span>
                </div>
                <div className="flex-1">
                  <div className="font-medium text-sm">Visual Search</div>
                  <div className="text-xs text-gray-500">Upload a photo to find similar items</div>
                </div>
              </button>

              <button className="w-full flex items-center gap-3 px-4 py-3 bg-[#f5f3ef] rounded-2xl hover:bg-[#e8d5d0] transition-all text-left group">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="text-xl">✨</span>
                </div>
                <div className="flex-1">
                  <div className="font-medium text-sm">Complete The Look</div>
                  <div className="text-xs text-gray-500">Match accessories to your outfit</div>
                </div>
              </button>

              <button className="w-full px-6 py-4 bg-gradient-to-r from-[#d4a59a] to-[#6b5b95] text-white rounded-2xl hover:shadow-xl transition-all flex items-center justify-center gap-2 font-medium">
                <MessageCircle className="w-5 h-5" />
                Open Full Chat
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
