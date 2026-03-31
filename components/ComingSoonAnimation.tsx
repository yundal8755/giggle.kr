"use client";

import { motion } from "framer-motion";

export const ComingSoonAnimation = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-8 mt-12">
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 10, delay: 0.2 }}
        className="relative"
      >
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-zinc-800 to-zinc-400 dark:from-zinc-100 dark:to-zinc-500 pb-2">
          giggle.kr
        </h1>
        <motion.div
          className="absolute -right-6 -top-4 w-4 h-4 rounded-full bg-blue-500"
          animate={{
            y: [0, -15, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="px-6 py-3 rounded-full bg-zinc-100 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800 backdrop-blur-sm"
      >
        <p className="text-lg md:text-xl font-medium text-zinc-600 dark:text-zinc-300">
          4월 말 오픈 예정
        </p>
      </motion.div>
    </div>
  );
};
