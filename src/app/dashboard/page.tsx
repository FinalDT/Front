'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button, SkeletonCard } from '@/components/ui';
import { session, storage } from '@/lib/utils';
import {
  mockPersonalContext,
  mockLearningStatistics,
  mockConceptMasteryList,
  mockStudyHistory
} from '@/lib/mockData';
import { cn } from '@/lib/utils';

export default function DashboardPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [userName, setUserName] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    // Check authentication
    if (!session.isAuthenticated()) {
      window.location.href = '/auth';
      return;
    }

    // Load user data
    const userId = session.getUserId();

    setUserName(`수학러버${userId?.slice(-4)}`);

    // Update time every minute
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);

    setTimeout(() => setIsLoading(false), 1500); // 로딩 시간 증가

    return () => clearInterval(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#FF90E8] via-[#90E8FF] to-[#FFB3F0] flex items-center justify-center p-4">
        <div className="text-center space-y-8 max-w-md mx-auto">
          {/* 메인 로딩 애니메이션 */}
          <motion.div
            className="w-32 h-32 mx-auto bg-white border-[6px] border-black shadow-[12px_12px_0px_0px_#000] flex items-center justify-center"
            animate={{
              rotate: [0, 360],
              scale: [1, 1.1, 1]
            }}
            transition={{
              rotate: { duration: 2, repeat: Infinity, ease: "linear" },
              scale: { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
            }}
          >
            <motion.span
              className="text-6xl"
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              📊
            </motion.span>
          </motion.div>

          {/* 메시지 */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-4xl font-black text-black uppercase">
              대시보드가 준비되어 있어요!
            </h2>
            <p className="text-xl font-bold text-black">
              학습 데이터를 불러오고 있어요 ✨
            </p>
          </motion.div>

          {/* 프로그레스 바 */}
          <motion.div
            className="w-full h-4 bg-white border-[3px] border-black shadow-[4px_4px_0px_0px_#000] overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <motion.div
              className="h-full bg-gradient-to-r from-[#FF90E8] to-[#90E8FF]"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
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

          {/* 재미있는 팁 */}
          <motion.div
            className="bg-white border-[3px] border-black shadow-[6px_6px_0px_0px_#000] p-4 rotate-1"
            initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
            animate={{ opacity: 1, scale: 1, rotate: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <p className="text-sm font-bold text-black mb-2">🎯 오늘의 팁!</p>
            <p className="text-xs text-black">
              매일 조금씩이라도 꾸준히 학습하면
              실력이 빠르게 향상돼요!
            </p>
          </motion.div>
        </div>
      </div>
    );
  }

<<<<<<< HEAD
  // 최근 학습 기록을 활동 형식으로 변환
  const recentActivities = mockStudyHistory.slice(0, 3).map((study) => {
    const typeConfig = {
      quiz: { icon: '📝', color: 'bg-success/20 border-success' },
      tutor: { icon: '💬', color: 'bg-info/20 border-info' },
      review: { icon: '📊', color: 'bg-warning/20 border-warning' }
    };
    const config = typeConfig[study.type];

    // 시간 차이 계산
    const timeDiff = Date.now() - study.date.getTime();
    const hoursDiff = Math.floor(timeDiff / (1000 * 60 * 60));
    const daysDiff = Math.floor(hoursDiff / 24);
    const timestamp = daysDiff > 0 ? `${daysDiff}일 전` : `${hoursDiff}시간 전`;

    return {
      id: study.id,
      type: study.type,
      title: study.title,
      description: study.questionsCount
        ? `${study.concepts.join(', ')} • ${study.questionsCount}문항 • ${study.accuracy}% 정답률`
        : `${study.concepts.join(', ')} • ${study.duration}분`,
      timestamp,
      icon: config.icon,
      color: config.color
    };
  });
=======
  // 기존 대시보드 렌더링 시작

  const recentActivities = [
    {
      id: '1',
      type: 'quiz',
      title: '사전평가 완료! 🎉',
      description: '중2 수학 평가 (5문항) • 75% 정답률',
      timestamp: '2시간 전',
      icon: '📝',
      color: 'bg-success/20 border-success'
    },
    {
      id: '2',
      type: 'tutor',
      title: 'AI 튜터와 대화',
      description: '이차방정식 개념 질문 • 3개 답변',
      timestamp: '3시간 전',
      icon: '💬',
      color: 'bg-info/20 border-info'
    },
    {
      id: '3',
      type: 'context',
      title: '학습 분석 업데이트',
      description: '최근 6문항 상세 분석 완료',
      timestamp: '1일 전',
      icon: '📊',
      color: 'bg-warning/20 border-warning'
    }
  ];
>>>>>>> ef5ac3201f660ce80a9e54e22081460ca97905d3

  const learningStats = {
    totalQuestions: mockLearningStatistics.totalQuestions,
    correctAnswers: mockLearningStatistics.correctAnswers,
    accuracy: mockLearningStatistics.accuracy,
    currentStreak: mockLearningStatistics.currentStreak,
    conceptsMastered: mockLearningStatistics.conceptsMastered,
    studyTime: `${Math.floor(mockLearningStatistics.totalStudyTime / 60)}시간 ${mockLearningStatistics.totalStudyTime % 60}분`,
    weeklyGoal: mockLearningStatistics.weeklyGoal,
    weakAreas: mockConceptMasteryList
      .filter(c => c.masteryLevel === 'beginner' || c.masteryLevel === 'intermediate')
      .slice(0, 3)
      .map(c => c.conceptName)
  };

  const greeting = () => {
    const hour = currentTime.getHours();
    if (hour < 6) return '밤늦게까지 공부하시는군요! 🌙';
    if (hour < 12) return '좋은 아침이에요! ☀️';
    if (hour < 18) return '좋은 오후예요! ☀️';
    if (hour < 22) return '좋은 저녁이에요! 🌅';
    return '늦은 시간까지 수고하세요! 🌙';
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" as const }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-bg via-soft/10 to-accent/5">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto p-6 pt-8"
      >
        {/* Hero Header */}
        <motion.div variants={itemVariants} className="mb-12">
          <div className="relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="grid grid-cols-12 h-full">
                {[...Array(48)].map((_, i) => (
                  <div key={i} className="border-r border-ink h-full"></div>
                ))}
              </div>
            </div>
            
            <div className="relative z-10 space-y-4">
              {/* Greeting Badge */}
              <div className="inline-flex items-center space-x-2 brutal-badge bg-accent text-ink">
                <span className="text-sm">👋</span>
                <span className="font-bold text-sm">{greeting()}</span>
              </div>
              
              {/* Main Greeting */}
              <h1 className="text-[40px] md:text-[56px] lg:text-[64px] font-[800] text-ink leading-tight">
                안녕하세요, <br className="md:hidden" />
                <span className="text-accent underline decoration-[4px] underline-offset-8">
                  {userName}
                </span>님! 
              </h1>
              
              <p className="text-[18px] md:text-[20px] text-text-secondary max-w-2xl leading-relaxed font-medium">
                오늘도 즐겁게 학습해보세요! 현재 <strong className="text-ink">정답률 {learningStats.accuracy}%</strong>로 
                꾸준히 성장하고 있어요. 🚀
              </p>
              
              {/* Quick Actions */}
              <div className="flex flex-wrap gap-3 pt-4">
                <Link href="/try">
                  <button className="brutal-button bg-accent hover:bg-accent-light">
                    <span className="mr-2">🎯</span>
                    새 평가 시작
                  </button>
                </Link>
                <Link href="/tutor">
                  <button className="brutal-button-outline">
                    <span className="mr-2">💬</span>
                    튜터와 대화
                  </button>
                </Link>
                <Link href="/context">
                  <button className="brutal-button-outline">
                    <span className="mr-2">📊</span>
                    학습 분석
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div variants={itemVariants} className="mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {/* Total Questions */}
            <div className="brutal-card p-6 text-center group hover:transform hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 mx-auto mb-4 brutal-card bg-info flex items-center justify-center text-[20px] group-hover:bounce-gentle">
                📝
              </div>
              <div className="text-[28px] md:text-[32px] font-bold text-ink mb-1">
                {learningStats.totalQuestions}
              </div>
              <div className="text-[12px] font-medium text-text-secondary">총 문제 수</div>
            </div>

            {/* Accuracy */}
            <div className="brutal-card p-6 text-center group hover:transform hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 mx-auto mb-4 brutal-card bg-accent flex items-center justify-center text-[20px] group-hover:bounce-gentle">
                🎯
              </div>
              <div className="text-[28px] md:text-[32px] font-bold text-accent mb-1">
                {learningStats.accuracy}%
              </div>
              <div className="text-[12px] font-medium text-text-secondary">정답률</div>
              <div className="mt-2">
                <div className="brutal-progress h-2">
                  <div 
                    className="brutal-progress-fill h-full"
                    style={{ width: `${learningStats.accuracy}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Streak */}
            <div className="brutal-card p-6 text-center group hover:transform hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 mx-auto mb-4 brutal-card bg-warning flex items-center justify-center text-[20px] group-hover:bounce-gentle">
                🔥
              </div>
              <div className="text-[28px] md:text-[32px] font-bold text-ink mb-1">
                {learningStats.currentStreak}
              </div>
              <div className="text-[12px] font-medium text-text-secondary">연속 정답</div>
            </div>

            {/* Study Time */}
            <div className="brutal-card p-6 text-center group hover:transform hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 mx-auto mb-4 brutal-card bg-success flex items-center justify-center text-[20px] group-hover:bounce-gentle">
                ⏱️
              </div>
              <div className="text-[16px] md:text-[20px] font-bold text-ink mb-1">
                {learningStats.studyTime}
              </div>
              <div className="text-[12px] font-medium text-text-secondary">총 학습 시간</div>
            </div>
          </div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Personal Context Preview - Large */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <div className="brutal-card p-8 h-full bg-gradient-to-br from-soft/30 to-accent/10">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 brutal-card bg-info flex items-center justify-center text-[20px]">
                      📊
                    </div>
                    <div>
                      <h3 className="text-[24px] font-bold text-ink">개인화 학습 분석</h3>
                      <p className="text-[14px] text-text-secondary">최근 활동 기반 맞춤 피드백</p>
                    </div>
                  </div>
                  <div className="brutal-badge bg-accent text-ink">
                    6문항 분석
                  </div>
                </div>

                {/* Context Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Recent Questions */}
                  <div className="space-y-3">
                    <h4 className="text-[16px] font-bold text-ink mb-3">최근 학습 문항</h4>
                    {mockPersonalContext.recentQuestions.slice(0, 4).map((question) => (
                      <div
                        key={question.id}
                        className="flex items-center space-x-3 p-3 brutal-card bg-bg/50 hover:bg-bg transition-colors"
                      >
                        <div className={cn(
                          "w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-bold",
                          question.isCorrect 
                            ? "bg-success text-white" 
                            : "bg-error text-white"
                        )}>
                          {question.isCorrect ? '✓' : '✗'}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-[14px] font-medium text-ink truncate">
                            {question.concept}
                          </div>
                          <div className="text-[12px] text-text-tertiary">
                            {new Date(question.timestamp).toLocaleDateString('ko-KR')}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Weak Areas */}
                  <div className="space-y-3">
                    <h4 className="text-[16px] font-bold text-ink mb-3">집중 학습 영역</h4>
                    <div className="space-y-3">
                      {learningStats.weakAreas.map((area, index) => (
                        <div key={index} className="brutal-card p-4 bg-warning/10 border-warning/50">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="text-[16px]">⚠️</span>
                            <span className="text-[14px] font-bold text-ink">{area}</span>
                          </div>
                          <p className="text-[12px] text-text-secondary">
                            추가 연습이 필요한 개념입니다
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t-[2px] border-ink/10">
                  <Link href="/context">
                    <Button className="brutal-button w-full bg-info hover:bg-info/80 text-white">
                      <span className="mr-2">📈</span>
                      상세 분석 보기
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          {/* AI Tutor Card */}
          <motion.div variants={itemVariants}>
            <div className="brutal-card p-8 h-full bg-gradient-to-br from-accent/20 to-bg relative overflow-hidden">
              {/* Background Icon */}
              <div className="absolute top-4 right-4 text-[120px] text-accent/10 transform rotate-12">
                🤖
              </div>
              
              <div className="relative z-10 space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="w-16 h-16 brutal-card bg-accent flex items-center justify-center text-[24px] pulse-gentle">
                    🤖
                  </div>
                  <div>
                    <h3 className="text-[20px] font-bold text-ink">AI 수학 튜터</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                      <span className="text-[12px] text-text-tertiary">온라인 • 즉시 응답</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-[14px] text-text-secondary leading-relaxed">
                    개인화된 학습기록을 바탕으로 맞춤형 설명과 연습 문제를 받아보세요.
                  </p>

                  {/* Quick Question Suggestions */}
                  <div className="space-y-3">
                    <div className="text-[12px] font-medium text-ink">💡 추천 질문:</div>
                    {[
                      "이차방정식 쉽게 푸는 법",
                      "함수 그래프 그리는 방법",
                      "최근 틀린 문제 해설"
                    ].map((question, i) => (
                      <div key={i} className="brutal-badge bg-soft/50 hover:bg-accent/20 transition-colors text-xs cursor-pointer">
                        {question}
                      </div>
                    ))}
                  </div>
                </div>

                <Link href="/tutor">
                  <Button className="brutal-button w-full bg-accent hover:bg-accent-light">
                    <span className="mr-2">💬</span>
                    튜터와 대화하기
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Recent Activities */}
        <motion.div variants={itemVariants}>
          <div className="brutal-card p-8">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 brutal-card bg-warning flex items-center justify-center text-[20px]">
                    📋
                  </div>
                  <h3 className="text-[24px] font-bold text-ink">최근 활동</h3>
                </div>
                <button className="brutal-badge bg-soft hover:bg-accent/20 transition-colors text-xs">
                  전체보기
                </button>
              </div>

              {recentActivities.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {recentActivities.map((activity, index) => (
                    <motion.div
                      key={activity.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="brutal-card p-6 hover:transform hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                          <div className={cn(
                            "w-12 h-12 rounded-full flex items-center justify-center text-[20px] border-[3px]",
                            activity.color
                          )}>
                            {activity.icon}
                          </div>
                          <div className="flex-1">
                            <h4 className="text-[14px] font-bold text-ink leading-tight">
                              {activity.title}
                            </h4>
                            <p className="text-[12px] text-text-tertiary mt-1">
                              {activity.timestamp}
                            </p>
                          </div>
                        </div>
                        
                        <p className="text-[13px] text-text-secondary leading-relaxed">
                          {activity.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 space-y-6">
                  <div className="w-24 h-24 mx-auto brutal-card bg-soft/50 flex items-center justify-center text-[32px]">
                    📝
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-[20px] font-bold text-ink">아직 기록이 없어요</h4>
                    <p className="text-[14px] text-text-secondary max-w-md mx-auto">
                      첫 번째 퀴즈를 풀거나 AI 튜터와 대화를 시작해보세요!
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 justify-center">
                    <Link href="/try">
                      <Button className="brutal-button bg-accent">
                        사전평가 시작
                      </Button>
                    </Link>
                    <Link href="/tutor">
                      <Button className="brutal-button-outline">
                        튜터 체험하기
                      </Button>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Power BI Dashboard */}
        <motion.div variants={itemVariants} className="mt-8">
          <div className="brutal-card p-8">
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 brutal-card bg-info flex items-center justify-center text-[20px]">
                  📊
                </div>
                <div>
                  <h3 className="text-[24px] font-bold text-ink">학습 분석 대시보드</h3>
                  <p className="text-[14px] text-ink/70">실시간 학습 데이터 분석 및 시각화</p>
                </div>
              </div>

              <div className="brutal-card p-6 bg-white border-[4px] border-ink shadow-[8px_8px_0_rgba(0,0,0,1)]">
                <div className="w-full h-[800px] min-h-[800px] border-[3px] border-ink/20 bg-gray-50 overflow-hidden">
                  <iframe
                    title="Power BI Dashboard - 학습자 데이터 분석"
                    width="100%"
                    height="100%"
                    src="https://app.fabric.microsoft.com/view?r=eyJrIjoiMDE0YjEyODktMjJmMC00ZDViLWExZTUtNDI5ZDdkMDg2YWUyIiwidCI6IjVmYjI1NmYwLWZiZjItNDBkMi04MWQ1LWJhYzFiMzJjNDE5ZCJ9&filter=gold%20vw_personal_item_enriched/learnerID%20eq%20%27A080000014%27%22"
                    frameBorder="0"
                    allowFullScreen={true}
                    scrolling="no"
                    className="w-full h-full"
                    style={{
                      minHeight: '800px',
                      border: 'none',
                      display: 'block'
                    }}
                  />
                </div>

                {/* Power BI 확대 버튼 */}
                <div className="mt-4 flex justify-end">
                  <button
                    onClick={() => window.open('https://app.fabric.microsoft.com/view?r=eyJrIjoiMDE0YjEyODktMjJmMC00ZDViLWExZTUtNDI5ZDdkMDg2YWUyIiwidCI6IjVmYjI1NmYwLWZiZjItNDBkMi04MWQ1LWJhYzFiMzJjNDE5ZCJ9&filter=gold%20vw_personal_item_enriched/learnerID%20eq%20%27A080000014%27%22', '_blank')}
                    className="px-4 py-2 bg-accent border-[3px] border-ink shadow-[3px_3px_0_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_rgba(0,0,0,1)] transition-all duration-150 text-[14px] font-bold text-ink"
                  >
                    🔍 전체 화면으로 보기
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Weekly Goal Progress */}
        <motion.div variants={itemVariants} className="mt-8">
          <div className="brutal-card p-6 bg-gradient-to-r from-success/20 to-accent/10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <span className="text-[24px]">🎯</span>
                <div>
                  <h4 className="text-[18px] font-bold text-ink">주간 목표</h4>
                  <p className="text-[12px] text-text-secondary">정답률 85% 달성하기</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[20px] font-bold text-ink">{learningStats.accuracy}%</div>
                <div className="text-[12px] text-text-tertiary">현재 진행률</div>
              </div>
            </div>

            <div className="brutal-progress h-4">
              <div
                className="brutal-progress-fill h-full transition-all duration-1000 ease-out"
                style={{ width: `${(learningStats.accuracy / learningStats.weeklyGoal) * 100}%` }}
              />
            </div>
<<<<<<< HEAD
            
            <div className="flex justify-between mt-2 text-[12px] text-text-tertiary">
=======

            <div className="flex justify-between mt-2 text-[12px] text-ink/60">
>>>>>>> ef5ac3201f660ce80a9e54e22081460ca97905d3
              <span>0%</span>
              <span className="font-bold text-accent">목표: {learningStats.weeklyGoal}%</span>
              <span>100%</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}