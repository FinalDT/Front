'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui';
<<<<<<< HEAD
import { ChatBubble, TypingIndicator } from '@/components/features/ChatBubble';
import { useTutorAPI } from '@/hooks/useTutorAPI';
import { TutorChatMessage } from '@/types/tutor.types';
=======
import { sendChatMessage, getSessionSummary, getHint } from '@/lib/tutorApi';

// 채팅 컴포넌트들을 동적 로딩 (안전한 방식)
const ChatBubble = dynamic(() => 
  import('@/components/features/ChatBubble')
    .then(mod => {
      if (!mod.ChatBubble) {
        throw new Error('ChatBubble component not found');
      }
      return { default: mod.ChatBubble };
    })
    .catch(error => {
      console.error('ChatBubble import failed:', error);
      return { default: () => <div className="p-4 text-red-500">Chat component failed to load</div> };
    }), {
  loading: () => (
    <div className="flex items-start space-x-3 animate-pulse">
      <div className="w-10 h-10 bg-gray-300 brutal-card" />
      <div className="flex-1 space-y-2">
        <div className="h-4 bg-gray-300 rounded w-3/4" />
        <div className="h-4 bg-gray-300 rounded w-1/2" />
      </div>
    </div>
  ),
  ssr: false
});

const TypingIndicator = dynamic(() => 
  import('@/components/features/ChatBubble')
    .then(mod => {
      if (!mod.TypingIndicator) {
        throw new Error('TypingIndicator component not found');
      }
      return { default: mod.TypingIndicator };
    })
    .catch(error => {
      console.error('TypingIndicator import failed:', error);
      return { default: () => <div className="p-4 text-red-500">Typing indicator failed to load</div> };
    }), {
  loading: () => (
    <div className="flex items-start space-x-3">
      <div className="w-10 h-10 bg-gray-300 brutal-card animate-pulse" />
      <div className="brutal-card p-4">
        <div className="flex space-x-1">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="w-2 h-2 bg-gray-300 rounded-full animate-pulse" />
          ))}
        </div>
      </div>
    </div>
  ),
  ssr: false
});

import { session, storage, generateId, delay } from '@/lib/utils';
import {
  ChatMessage,
  mockRecommendedActions,
  mockPersonalContext
} from '@/lib/mockData';
>>>>>>> ef5ac3201f660ce80a9e54e22081460ca97905d3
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

<<<<<<< HEAD
  // 메시지 스크롤
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

=======
  // State
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [currentStreamingMessage, setCurrentStreamingMessage] = useState<ChatMessage | null>(null);
  const [showContextSummary, setShowContextSummary] = useState(false);
  const [personalContext, setPersonalContext] = useState(mockPersonalContext);
  const [showSidebar, setShowSidebar] = useState(true);
  const [lastGeneratedQuestion, setLastGeneratedQuestion] = useState<any>(null);

  // Initialize component
  useEffect(() => {
    // Check authentication
    if (!session.isAuthenticated()) {
      router.push('/auth');
      return;
    }

    // Load context from URL params
    const contextParam = searchParams.get('ctx');
    if (contextParam === 'latest6') {
      setPersonalContext(mockPersonalContext);
      setShowContextSummary(true);
    }

    // Load saved messages
    const savedMessages = storage.get('tutorMessages');
    if (savedMessages && Array.isArray(savedMessages)) {
      // timestamp를 Date 객체로 복원
      const restoredMessages = savedMessages.map(msg => ({
        ...msg,
        timestamp: msg.timestamp instanceof Date ? msg.timestamp : new Date(msg.timestamp)
      }));
      setMessages(restoredMessages);
    }

    // Welcome message for first visit - 진단 테스트 요약 호출
    if (!savedMessages || savedMessages.length === 0) {
      setTimeout(async () => {
        setIsTyping(true);

        try {
          // 학년별 고정 ID 가져오기 (tutorApi.ts의 getGradeBasedIds 로직과 동일)
          const currentGrade = localStorage.getItem('currentGrade') || '8';
          let learnerID, sessionId;

          switch (currentGrade) {
            case '9': // 중3
              learnerID = 'A090000049';
              sessionId = 'rt-20250918:first6:A090000049:0';
              break;
            case '8': // 중2
              learnerID = 'A080000014';
              sessionId = 'rt-20250928:first6:A080000014:0';
              break;
            case '7': // 중1
              learnerID = 'A070000533';
              sessionId = 'rt-20250918:first6:A070000533:0';
              break;
            default:
              learnerID = 'A080000014';
              sessionId = 'rt-20250928:first6:A080000014:0';
          }

          // 진단 테스트 요약 API 호출
          const summaryResponse = await getSessionSummary(learnerID, sessionId);

          const welcomeMessage: ChatMessage = {
            id: generateId(),
            content: summaryResponse.feedback,
            sender: 'tutor',
            timestamp: new Date(),
            actions: [
              { label: "약점 개념 학습하기", action: "약점 개념을 설명해주세요" },
              { label: "유사 문제 풀어보기", action: "비슷한 문제를 더 주세요" },
              { label: "다른 질문하기", action: "다른 수학 질문이 있어요" }
            ]
          };

          setMessages([welcomeMessage]);
        } catch (error) {
          console.error('Session summary API error:', error);

          // 폴백 메시지
          const fallbackMessage: ChatMessage = {
            id: generateId(),
            content: "안녕하세요! 저는 여러분의 수학 학습을 도와드리는 AI 튜터입니다. 😊\n\n진단 테스트 결과를 분석하고 있습니다. 어떤 문제에 대해 도움이 필요하신가요?",
            sender: 'tutor',
            timestamp: new Date(),
            actions: [
              { label: "이차방정식 설명해주세요", action: "이차방정식이 뭐예요?" },
              { label: "함수 그래프 그리는 법", action: "함수 그래프를 어떻게 그려요?" },
              { label: "분수 계산 도와주세요", action: "분수 계산을 도와주세요" }
            ]
          };

          setMessages([fallbackMessage]);
        }

        setIsTyping(false);
      }, 1000);
    }

    // Focus input on mount
    inputRef.current?.focus();
  }, [router, searchParams]);

  // Save messages when they change
  useEffect(() => {
    if (messages.length > 0) {
      storage.set('tutorMessages', messages);
    }
  }, [messages]);

  // Auto-scroll to bottom
>>>>>>> ef5ac3201f660ce80a9e54e22081460ca97905d3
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
<<<<<<< HEAD
      await sendMessage(message, assessmentItemID);
    } catch (error) {
      console.error('메시지 전송 실패:', error);
=======
      // Prepare conversation history for API
      const conversationHistory = messages.map(msg => ({
        role: msg.sender === 'user' ? 'user' as const : 'assistant' as const,
        content: msg.content
      }));

      // 메시지 유형 분석
      const messageContent = userMessage.content.toLowerCase();
      const isHintRequest = messageContent.includes('힌트') ||
                           messageContent.includes('hint') ||
                           messageContent.includes('도와') ||
                           messageContent.includes('어떻게') ||
                           messageContent.includes('방법');

      let response;

      if (isHintRequest) {
        console.log('🎯 힌트 요청 감지 - getHint API 호출');
        console.log('📝 사용할 문제 데이터:', lastGeneratedQuestion);

        if (!lastGeneratedQuestion) {
          console.log('⚠️ 저장된 문제 데이터가 없음 - 일반 채팅으로 처리');
          response = await sendChatMessage(userMessage.content, conversationHistory);
        } else {
          response = await getHint(lastGeneratedQuestion, userMessage.content, conversationHistory);
        }
      } else {
        console.log('💬 일반 채팅 - sendChatMessage API 호출');
        response = await sendChatMessage(userMessage.content, conversationHistory);
      }

      // Create tutor response message
      const responseMessage: ChatMessage = {
        id: generateId(),
        content: response.feedback,
        sender: 'tutor',
        timestamp: new Date(),
        actions: getQuickActions(userMessage.content)
      };

      // Add empty message first for streaming effect
      setMessages(prev => [...prev, { ...responseMessage, content: '' }]);
      setCurrentStreamingMessage(responseMessage);

      // Simulate typing animation
      await delay(Math.min(response.feedback.length * 20, 2000) + 500);

      // Update with final content
      setMessages(prev =>
        prev.map(msg =>
          msg.id === responseMessage.id
            ? { ...msg, content: responseMessage.content, actions: responseMessage.actions || [] }
            : msg
        )
      );

      setCurrentStreamingMessage(null);

      // If API returned generated question data, add follow-up message
      if (response.generated_question_data) {
        // 생성된 문제 데이터 저장
        setLastGeneratedQuestion(response.generated_question_data);
        console.log('💾 문제 데이터 저장됨:', response.generated_question_data);

        await delay(500);

        const questionMessage: ChatMessage = {
          id: generateId(),
          content: `📝 **유사 문제**\n\n${response.generated_question_data.new_question_text}`,
          sender: 'tutor',
          timestamp: new Date(),
          actions: [
            { label: "힌트 주세요", action: "이 문제에 대한 힌트를 주세요" },
            { label: "풀이 과정 설명", action: "이 문제의 풀이 과정을 설명해주세요" },
            { label: "정답 확인", action: `정답이 ${response.generated_question_data.correct_answer}인가요?` }
          ]
        };

        setMessages(prev => [...prev, questionMessage]);
      }

    } catch (error) {
      console.error('AI Tutor API error:', error);

      // Fallback to mock response on error
      const fallbackMessage: ChatMessage = {
        id: generateId(),
        content: "죄송합니다. 일시적으로 서비스에 문제가 발생했습니다. 잠시 후 다시 시도해주세요.",
        sender: 'tutor',
        timestamp: new Date(),
        actions: [
          { label: "다시 시도", action: userMessage.content },
          { label: "다른 질문하기", action: "다른 수학 질문이 있어요" }
        ]
      };

      setMessages(prev => [...prev, fallbackMessage]);
>>>>>>> ef5ac3201f660ce80a9e54e22081460ca97905d3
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