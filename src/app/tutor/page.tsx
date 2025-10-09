'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui';
import { ChatBubble, TypingIndicator } from '@/components/features/ChatBubble';
import { useTutorAPI } from '@/hooks/useTutorAPI';
import { TutorChatMessage } from '@/types/tutor.types';
import { cn } from '@/lib/utils';

export default function TutorPage() {
  // 튜터 API 훅 사용 (중2, 남성, 자동 초기화)
  const {
    sessionState,
    messages,
    isLoading,
    error,
    sendMessage,
    handleQuickReply,
    moveToNextStep,
    moveToPreviousStep,
    resetSession,
    getCurrentStep,
    canMoveToNextStep,
    canMoveToPreviousStep
  } = useTutorAPI({
    grade: 2,
    gender: 'M',
    autoInitialize: true
  });

  // 로컬 상태
  const [inputMessage, setInputMessage] = useState('');
  const [showDebugInfo, setShowDebugInfo] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // 메시지 스크롤
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // 메시지 전송 핸들러
  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const message = inputMessage.trim();
    setInputMessage('');

    // Step 2, 3에서는 assessmentItemID가 필요할 수 있음 (임시로 고정값 사용)
    const assessmentItemID = getCurrentStep() > 1 ? 'A070001001' : undefined;

    try {
      await sendMessage(message, assessmentItemID);
    } catch (error) {
      console.error('메시지 전송 실패:', error);
    }
  };

  // 엔터키 처리
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // 퀵 리플라이 핸들러
  const handleQuickReplyClick = async (replyText: string) => {
    try {
      await handleQuickReply(replyText);
    } catch (error) {
      console.error('퀵 리플라이 전송 실패:', error);
    }
  };

  // 초기 진단 요약 시작
  const startDiagnosisSummary = async () => {
    await sendMessage('진단 요약을 시작해주세요.');
  };

  // 애니메이션 variants
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 260,
        damping: 20,
        staggerChildren: 0.1
      }
    }
  };

  const messageVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring" as const,
        stiffness: 300,
        damping: 25
      }
    }
  };

  return (
    <motion.div
      className="min-h-screen bg-bg flex flex-col"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* 헤더 */}
      <motion.header
        className="bg-bg border-b-[3px] border-ink p-4 shadow-[0_4px_0_rgba(0,0,0,1)]"
        initial={{ y: -50, opacity: 0 }}
        animate={{
          y: 0,
          opacity: 1,
          transition: {
            type: "spring" as const,
            stiffness: 260,
            damping: 20,
            delay: 0.1
          }
        }}
      >
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <motion.div
              className="w-12 h-12 bg-accent border-[3px] border-ink shadow-[0_4px_0_rgba(0,0,0,1)] flex items-center justify-center"
              whileHover={{
                scale: 1.1,
                rotate: [0, -10, 10, -10, 0],
                transition: { duration: 0.5 }
              }}
            >
              <span className="text-[20px]">🤖</span>
            </motion.div>
            <div>
              <h1 className="text-[24px] font-bold text-ink">AI 튜터</h1>
              <p className="text-[14px] text-text-secondary">
                Step {getCurrentStep()}/3 • {sessionState.grade} • {sessionState.gender === 'M' ? '남성' : '여성'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* 단계 네비게이션 */}
            <div className="flex items-center space-x-1">
              <Button
                size="sm"
                variant="outline"
                onClick={moveToPreviousStep}
                disabled={!canMoveToPreviousStep()}
                className="text-[12px]"
              >
                ← 이전
              </Button>
              <span className="text-[12px] px-2 py-1 bg-accent border-[2px] border-ink">
                {getCurrentStep()}/3
              </span>
              <Button
                size="sm"
                variant="outline"
                onClick={moveToNextStep}
                disabled={!canMoveToNextStep()}
                className="text-[12px]"
              >
                다음 →
              </Button>
            </div>

            {/* 디버그 토글 */}
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setShowDebugInfo(!showDebugInfo)}
              className="text-[12px]"
            >
              🔧
            </Button>

            {/* 리셋 버튼 */}
            <Button
              size="sm"
              variant="outline"
              onClick={resetSession}
              className="text-[12px]"
            >
              🔄 리셋
            </Button>
          </div>
        </div>
      </motion.header>

      {/* 디버그 정보 */}
      <AnimatePresence>
        {showDebugInfo && (
          <motion.div
            className="bg-yellow-100 border-b-[2px] border-ink p-3"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="max-w-4xl mx-auto">
              <h3 className="font-bold text-[12px] mb-2">🔧 디버그 정보</h3>
              <div className="grid grid-cols-2 gap-4 text-[11px]">
                <div>
                  <strong>세션 정보:</strong>
                  <pre className="text-[10px] bg-white p-2 rounded mt-1 overflow-x-auto">
                    {JSON.stringify({
                      learnerID: sessionState.learnerID,
                      sessionID: sessionState.sessionID,
                      testID: sessionState.testID,
                      currentStep: getCurrentStep()
                    }, null, 2)}
                  </pre>
                </div>
                <div>
                  <strong>상태:</strong>
                  <pre className="text-[10px] bg-white p-2 rounded mt-1 overflow-x-auto">
                    {JSON.stringify({
                      isLoading,
                      error,
                      messagesCount: messages.length,
                      conversationHistoryCount: sessionState.conversationHistory.length
                    }, null, 2)}
                  </pre>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 메시지 영역 */}
      <motion.main
        className="flex-1 flex flex-col overflow-hidden"
        variants={containerVariants}
      >
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* 시작 메시지 */}
            {messages.length === 0 && !isLoading && (
              <motion.div
                className="text-center py-12"
                variants={messageVariants}
              >
                <motion.div
                  className="w-16 h-16 bg-accent border-[3px] border-ink shadow-[0_6px_0_rgba(0,0,0,1)] rounded-full flex items-center justify-center mx-auto mb-4"
                  animate={{
                    y: [0, -10, 0],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <span className="text-[24px]">🤖</span>
                </motion.div>
                <h2 className="text-[20px] font-bold text-ink mb-2">AI 튜터와 대화하기</h2>
                <p className="text-[14px] text-text-secondary mb-6 max-w-md mx-auto">
                  3단계 학습 지원을 통해 수학 실력을 향상시켜보세요.
                  <br />
                  Step 1: 진단 요약 → Step 2: 문항 피드백 → Step 3: 힌트 제공
                </p>
                <Button
                  onClick={startDiagnosisSummary}
                  disabled={isLoading}
                  className="shadow-[0_4px_0_rgba(0,0,0,1)] hover:shadow-[0_2px_0_rgba(0,0,0,1)] transform hover:-translate-y-0.5 transition-all duration-150"
                >
                  📊 진단 요약 시작하기
                </Button>
              </motion.div>
            )}

            {/* 메시지 목록 */}
            <AnimatePresence>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  variants={messageVariants}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, x: message.sender === 'user' ? 50 : -50 }}
                  layout
                >
                  <ChatBubble
                    message={{
                      id: message.id,
                      sender: message.sender,
                      content: message.content,
                      timestamp: message.timestamp,
                      actions: message.actions
                    }}
                    onActionClick={(action) => {
                      console.log('Action clicked:', action);
                      if (action !== 'retry' && action !== 'new_question') {
                        handleQuickReplyClick(action);
                      }
                    }}
                  />

                  {/* 퀵 리플라이 버튼들 */}
                  {message.quickReplies && message.quickReplies.length > 0 && (
                    <motion.div
                      className="mt-3 flex flex-wrap gap-2"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      {message.quickReplies.map((reply, index) => (
                        <Button
                          key={index}
                          size="sm"
                          variant="outline"
                          onClick={() => handleQuickReplyClick(reply.text)}
                          disabled={isLoading}
                          className="text-[12px] bg-soft-light hover:bg-accent border-[2px] border-ink shadow-[0_2px_0_rgba(0,0,0,0.3)] hover:shadow-[0_1px_0_rgba(0,0,0,0.3)] transform hover:-translate-y-0.5 transition-all duration-150"
                        >
                          ⚡ {reply.text}
                        </Button>
                      ))}
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* 타이핑 인디케이터 */}
            <AnimatePresence>
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                >
                  <TypingIndicator />
                </motion.div>
              )}
            </AnimatePresence>

            {/* 에러 메시지 */}
            <AnimatePresence>
              {error && (
                <motion.div
                  className="bg-red-100 border-[2px] border-red-500 p-4 rounded"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <p className="text-red-700 text-[14px]">⚠️ {error}</p>
                </motion.div>
              )}
            </AnimatePresence>

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* 입력 영역 */}
        <motion.footer
          className="bg-bg border-t-[3px] border-ink p-4 shadow-[0_-4px_0_rgba(0,0,0,1)]"
          initial={{ y: 50, opacity: 0 }}
          animate={{
            y: 0,
            opacity: 1,
            transition: {
              type: "spring" as const,
              stiffness: 260,
              damping: 20,
              delay: 0.2
            }
          }}
        >
          <div className="max-w-4xl mx-auto">
            <div className="flex space-x-3">
              <textarea
                ref={inputRef}
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={`Step ${getCurrentStep()}에서 질문해보세요... (Shift+Enter로 줄바꿈)`}
                disabled={isLoading}
                className={cn(
                  "flex-1 min-h-[60px] max-h-[120px] p-3 border-[3px] border-ink",
                  "resize-none bg-bg text-ink placeholder-ink/50",
                  "focus:outline-none focus:shadow-[0_0_0_3px_rgba(255,215,0,0.3)]",
                  "disabled:opacity-50 disabled:cursor-not-allowed",
                  "shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)]"
                )}
                rows={2}
              />
              <Button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isLoading}
                className="px-6 py-3 h-auto shadow-[0_4px_0_rgba(0,0,0,1)] hover:shadow-[0_2px_0_rgba(0,0,0,1)] transform hover:-translate-y-0.5 transition-all duration-150"
              >
                {isLoading ? (
                  <motion.div
                    className="w-4 h-4 border-2 border-ink border-t-transparent rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                ) : (
                  <span>전송 →</span>
                )}
              </Button>
            </div>

            {/* 단계별 도움말 */}
            <motion.div
              className="mt-3 text-[12px] text-text-tertiary text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {getCurrentStep() === 1 && "💡 진단 요약: 전체적인 학습 상태를 파악해보세요"}
              {getCurrentStep() === 2 && "💡 문항 피드백: 특정 문제에 대한 자세한 설명을 받아보세요"}
              {getCurrentStep() === 3 && "💡 힌트 제공: 문제 해결을 위한 구체적인 힌트를 요청해보세요"}
            </motion.div>
          </div>
        </motion.footer>
      </motion.main>
    </motion.div>
  );
}