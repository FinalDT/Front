'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { storage } from '@/lib/utils';

export default function LoadingPage() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  const loadingSteps = [
    { text: "답안을 분석하고 있어요...", emoji: "🔍", duration: 1000 },
    { text: "데이터를 처리 중이에요...", emoji: "⚡", duration: 800 },
    { text: "결과를 생성하고 있어요...", emoji: "📊", duration: 1200 },
    { text: "거의 완료되었어요!", emoji: "🚀", duration: 600 }
  ];

  useEffect(() => {
    let progressInterval: NodeJS.Timeout;
    let stepTimeout: NodeJS.Timeout;

    // 진행률 업데이트
    progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + Math.random() * 3 + 1;
      });
    }, 50);

    // 단계별 메시지 업데이트
    const updateStep = (stepIndex: number) => {
      if (stepIndex < loadingSteps.length) {
        setCurrentStep(stepIndex);
        stepTimeout = setTimeout(() => {
          updateStep(stepIndex + 1);
        }, loadingSteps[stepIndex].duration);
      } else {
        // 로딩 완료 - results-teaser로 이동
        const pendingSessionId = storage.get('pendingSessionId');
        storage.remove('pendingSessionId');

        setTimeout(() => {
          if (pendingSessionId) {
            router.push(`/results-teaser?session=${pendingSessionId}`);
          } else {
            router.push('/dashboard');
          }
        }, 500);
      }
    };

    updateStep(0);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(stepTimeout);
    };
  }, [router]);

  const currentStepData = loadingSteps[currentStep] || loadingSteps[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FF90E8] via-[#90E8FF] to-[#FFB3F0] flex items-center justify-center p-4">
      <div className="text-center space-y-8 max-w-md mx-auto">
        {/* 로딩 애니메이션 */}
        <motion.div
          className="w-32 h-32 mx-auto bg-white border-[6px] border-black shadow-[12px_12px_0px_0px_#000] flex items-center justify-center"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{
            rotate: { duration: 2, repeat: Infinity, ease: "linear" },
            scale: { duration: 1, repeat: Infinity, ease: "easeInOut" }
          }}
        >
          <motion.span
            className="text-6xl"
            key={currentStep}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.5, ease: "backOut" }}
          >
            {currentStepData.emoji}
          </motion.span>
        </motion.div>

        {/* 단계별 메시지 */}
        <motion.div
          className="space-y-4"
          key={currentStep}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-black text-black uppercase">
            퀴즈 결과 생성 중
          </h2>
          <p className="text-xl font-bold text-black">
            {currentStepData.text}
          </p>
        </motion.div>

        {/* 진행률 바 */}
        <div className="space-y-4">
          <div className="w-full h-6 bg-white border-[3px] border-black shadow-[4px_4px_0px_0px_#000] overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#FF90E8] to-[#90E8FF] border-r-[2px] border-black"
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
          <p className="text-lg font-bold text-black">
            {Math.round(Math.min(progress, 100))}%
          </p>
        </div>

        {/* 재미있는 팁 */}
        <motion.div
          className="bg-white border-[3px] border-black shadow-[6px_6px_0px_0px_#000] p-4 -rotate-1"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <p className="text-sm font-bold text-black mb-2">💡 퀴즈 팁!</p>
          <p className="text-xs text-black">
            틀린 문제는 AI 튜터와 함께 다시 풀어보세요.
            개념 이해가 훨씬 쉬워져요!
          </p>
        </motion.div>

        {/* 로딩 점들 */}
        <div className="flex justify-center space-x-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-3 h-3 bg-black rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 1, 0.3]
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.2
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}