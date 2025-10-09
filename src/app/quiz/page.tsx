'use client';

import { useSearchParams } from 'next/navigation';
import dynamic from 'next/dynamic';
import { useState, useEffect } from 'react';

import { motion, AnimatePresence } from 'framer-motion';
import { LoadingSpinner } from '@/components/ui';

// 부드러운 로딩 전환을 위한 컴포넌트
function SmoothLoadingScreen() {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="loading"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{
          opacity: { duration: 0.3 },
          scale: { duration: 0.4, ease: [0.4, 0, 0.2, 1] }
        }}
        className="min-h-screen bg-bg flex items-center justify-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="text-center space-y-8"
        >
          {/* Modern animated loader */}
          <LoadingSpinner size="xl" variant="bounce" />

          <div className="space-y-3">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.1, duration: 0.3 }}
              className="text-3xl font-bold text-ink uppercase"
            >
              문제 준비 중...
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.2, duration: 0.3 }}
              className="text-lg text-text-secondary font-medium"
            >
              곧 시작됩니다! 🚀
            </motion.p>
          </div>

          {/* Animated progress dots */}
          <div className="flex justify-center space-x-2">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-3 h-3 bg-accent border-2 border-ink rounded-full"
                animate={{
                  y: ['0%', '-50%', '0%'],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 0.6,
                  repeat: Infinity,
                  delay: i * 0.15,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// BrutalQuiz 컴포넌트를 동적 로딩 (부드러운 로딩 경험)
const BrutalQuiz = dynamic(() =>
  import('@/components/features/BrutalQuiz')
    .then(mod => {
      if (!mod.BrutalQuiz) {
        throw new Error('BrutalQuiz component not found');
      }
      return { default: mod.BrutalQuiz };
    })
    .catch(error => {
      console.error('BrutalQuiz import failed:', error);
      return { default: () => (
        <div className="min-h-screen bg-bg flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-6"
          >
            <div className="text-8xl">😱</div>
            <h1 className="text-4xl font-black text-ink uppercase">퀴즈 로딩 실패</h1>
            <p className="text-xl text-text-secondary font-bold">페이지를 새로고침해주세요!</p>
          </motion.div>
        </div>
      ) };
    }), {
  loading: () => <SmoothLoadingScreen />,
  ssr: false, // 상호작용이 많은 컴포넌트는 SSR 제외
});

export default function QuizPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session');

  if (!sessionId) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="text-8xl mb-6"
          >
            😱
          </motion.div>

          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-4xl font-black text-ink mb-4 uppercase"
          >
            세션을 찾을 수 없습니다!
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-text-secondary font-bold mb-8"
          >
            사전평가를 다시 시작해주세요!
          </motion.p>

          <motion.a
            href="/try"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.05, rotate: 0 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center h-16 px-8
                      border-4 border-ink bg-accent text-ink
                      font-black text-lg uppercase
                      shadow-[8px_8px_0px_0px_#000]
                      hover:shadow-[4px_4px_0px_0px_#000]
                      hover:translate-x-[4px] hover:translate-y-[4px]
                      transition-all duration-75 rotate-[-1deg]"
          >
            사전평가 시작하기 🚀
          </motion.a>
        </motion.div>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="quiz"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <BrutalQuiz sessionId={sessionId} />
      </motion.div>
    </AnimatePresence>
  );
}