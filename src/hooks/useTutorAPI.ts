// 튜터 API를 위한 React Hook

import { useState, useCallback, useEffect } from 'react';
import {
  TutorSessionState,
  TutorAPIResponse,
  ConversationMessage,
  TutorChatMessage,
  Gender
} from '@/types/tutor.types';
import {
  callTutorAPI,
  generateLearnerID,
  generateSessionID,
  generateFallbackResponse
} from '@/lib/tutorAPI';

interface UseTutorAPIOptions {
  grade: number;
  gender?: Gender;
  testID?: string;
  autoInitialize?: boolean;
}

interface UseTutorAPIReturn {
  // 상태
  sessionState: TutorSessionState;
  messages: TutorChatMessage[];
  isLoading: boolean;
  error: string | null;

  // 액션
  initializeSession: () => void;
  sendMessage: (message: string, assessmentItemID?: string) => Promise<void>;
  moveToNextStep: () => void;
  moveToPreviousStep: () => void;
  resetSession: () => void;
  handleQuickReply: (replyText: string) => Promise<void>;

  // 상태 조회
  getCurrentStep: () => 1 | 2 | 3;
  canMoveToNextStep: () => boolean;
  canMoveToPreviousStep: () => boolean;
}

export function useTutorAPI(options: UseTutorAPIOptions): UseTutorAPIReturn {
  const {
    grade,
    gender = 'M',
    testID = 'A070000001',
    autoInitialize = true
  } = options;

  // 기본 세션 상태
  const [sessionState, setSessionState] = useState<TutorSessionState>(() => {
    const learnerID = generateLearnerID(grade);
    const sessionID = generateSessionID(learnerID, gender);

    return {
      currentStep: 1,
      learnerID,
      sessionID,
      testID,
      grade: `중${grade}`,
      gender,
      conversationHistory: [],
      isLoading: false,
      error: null
    };
  });

  const [messages, setMessages] = useState<TutorChatMessage[]>([]);

  // 파생 상태
  const isLoading = sessionState.isLoading;
  const error = sessionState.error;

  // 세션 초기화
  const initializeSession = useCallback(() => {
    const learnerID = generateLearnerID(grade);
    const sessionID = generateSessionID(learnerID, gender);

    setSessionState({
      currentStep: 1,
      learnerID,
      sessionID,
      testID,
      grade: `중${grade}`,
      gender,
      conversationHistory: [],
      isLoading: false,
      error: null
    });

    setMessages([]);

    console.log('🚀 튜터 세션 초기화:', {
      learnerID,
      sessionID,
      testID,
      grade: `중${grade}`,
      gender
    });
  }, [grade, gender, testID]);

  // 메시지 전송
  const sendMessage = useCallback(async (
    userMessage: string,
    assessmentItemID?: string
  ) => {
    if (!userMessage.trim()) return;

    console.group(`💬 메시지 전송 - Step ${sessionState.currentStep}`);
    console.log('👤 사용자 메시지:', userMessage);
    console.log('📝 Assessment Item ID:', assessmentItemID);

    // 사용자 메시지 추가
    const userChatMessage: TutorChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      content: userMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userChatMessage]);

    // 로딩 상태 설정
    setSessionState(prev => ({
      ...prev,
      isLoading: true,
      error: null
    }));

    try {
      // API 호출
      const response: TutorAPIResponse = await callTutorAPI(
        sessionState.currentStep,
        userMessage,
        {
          learnerID: sessionState.learnerID,
          sessionID: sessionState.sessionID,
          testID: sessionState.testID,
          grade: sessionState.grade,
          gender: sessionState.gender,
          assessmentItemID,
          conversationHistory: sessionState.conversationHistory
        }
      );

      console.log('🤖 AI 응답:', response);

      // 대화 히스토리 업데이트
      const newConversationHistory: ConversationMessage[] = [
        ...sessionState.conversationHistory,
        {
          role: 'user',
          content: userMessage,
          timestamp: new Date().toISOString()
        },
        {
          role: 'assistant',
          content: response.feedback,
          timestamp: new Date().toISOString()
        }
      ];

      // 튜터 응답 메시지 생성
      const tutorChatMessage: TutorChatMessage = {
        id: `tutor-${Date.now()}`,
        sender: 'tutor',
        content: response.feedback,
        timestamp: new Date(),
        quickReplies: response.quick_replies,
        actions: response.quick_replies?.map(reply => ({
          label: reply.text,
          action: reply.action || reply.text
        }))
      };

      setMessages(prev => [...prev, tutorChatMessage]);

      // 세션 상태 업데이트
      setSessionState(prev => ({
        ...prev,
        conversationHistory: newConversationHistory,
        isLoading: false,
        error: null
      }));

      console.log('✅ 메시지 전송 완료');
      console.groupEnd();

    } catch (error) {
      console.error('❌ 메시지 전송 실패:', error);

      // 폴백 응답 생성
      const fallbackResponse = generateFallbackResponse(sessionState.currentStep, userMessage);

      const errorMessage: TutorChatMessage = {
        id: `tutor-error-${Date.now()}`,
        sender: 'tutor',
        content: fallbackResponse.feedback,
        timestamp: new Date(),
        quickReplies: fallbackResponse.quick_replies,
        actions: fallbackResponse.quick_replies?.map(reply => ({
          label: reply.text,
          action: reply.action || reply.text
        }))
      };

      setMessages(prev => [...prev, errorMessage]);

      setSessionState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : '알 수 없는 오류가 발생했습니다.'
      }));

      console.groupEnd();
    }
  }, [sessionState]);

  // 퀵 리플라이 처리
  const handleQuickReply = useCallback(async (replyText: string) => {
    console.log('⚡ 퀵 리플라이 클릭:', replyText);
    await sendMessage(replyText);
  }, [sendMessage]);

  // 다음 단계로 이동
  const moveToNextStep = useCallback(() => {
    if (sessionState.currentStep < 3) {
      setSessionState(prev => ({
        ...prev,
        currentStep: (prev.currentStep + 1) as 1 | 2 | 3
      }));
      console.log(`📈 Step ${sessionState.currentStep + 1}로 이동`);
    }
  }, [sessionState.currentStep]);

  // 이전 단계로 이동
  const moveToPreviousStep = useCallback(() => {
    if (sessionState.currentStep > 1) {
      setSessionState(prev => ({
        ...prev,
        currentStep: (prev.currentStep - 1) as 1 | 2 | 3
      }));
      console.log(`📉 Step ${sessionState.currentStep - 1}로 이동`);
    }
  }, [sessionState.currentStep]);

  // 세션 리셋
  const resetSession = useCallback(() => {
    console.log('🔄 튜터 세션 리셋');
    initializeSession();
  }, [initializeSession]);

  // 상태 조회 함수들
  const getCurrentStep = useCallback(() => sessionState.currentStep, [sessionState.currentStep]);
  const canMoveToNextStep = useCallback(() => sessionState.currentStep < 3, [sessionState.currentStep]);
  const canMoveToPreviousStep = useCallback(() => sessionState.currentStep > 1, [sessionState.currentStep]);

  // 자동 초기화
  useEffect(() => {
    if (autoInitialize) {
      initializeSession();
    }
  }, [autoInitialize, initializeSession]);

  return {
    // 상태
    sessionState,
    messages,
    isLoading,
    error,

    // 액션
    initializeSession,
    sendMessage,
    moveToNextStep,
    moveToPreviousStep,
    resetSession,
    handleQuickReply,

    // 상태 조회
    getCurrentStep,
    canMoveToNextStep,
    canMoveToPreviousStep
  };
}