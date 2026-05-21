import { motion } from 'motion/react';
import { MessageSquare, Sparkles } from 'lucide-react';

interface FloatingAITriggerProps {
  onClick: () => void;
}

export function FloatingAITrigger({ onClick }: FloatingAITriggerProps) {
  return (
    <motion.button
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', duration: 0.8 }}
      onClick={onClick}
      className="fixed bottom-8 right-8 z-40 group flex items-center gap-3 bg-[#111111] text-white px-6 py-4 rounded-full shadow-2xl hover:bg-[#333333] transition-colors"
      title="Open Style Assistant"
    >
      <Sparkles className="w-4 h-4" />
      <span className="text-[10px] font-medium uppercase tracking-[0.2em]">Style Assistant</span>
    </motion.button>
  );
}
