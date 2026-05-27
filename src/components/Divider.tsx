import { motion } from "motion/react";

export default function Divider() {
  return (
    <div className="flex items-center justify-center py-12 md:py-20 overflow-hidden">
      <motion.div 
        initial={{ width: 0, opacity: 0 }}
        whileInView={{ width: "100%", opacity: 1 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
        className="flex items-center justify-center max-w-4xl w-full px-6"
      >
        <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#C9A84C]/50 to-[#C9A84C]"></div>
        
        {/* Elegant geometric separator logo detail */}
        <div className="mx-4 flex items-center justify-center gap-1.5">
          <div className="w-1 h-1 rounded-full bg-[#C9A84C]"></div>
          <div className="w-2 h-2 rotate-45 border border-[#C9A84C] bg-[#FAF8F5]"></div>
          <div className="w-1 h-1 rounded-full bg-[#C9A84C]"></div>
        </div>
        
        <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#C9A84C]/50 to-[#C9A84C]"></div>
      </motion.div>
    </div>
  );
}
