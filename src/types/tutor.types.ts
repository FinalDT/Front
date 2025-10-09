// 튜터 시스템을 위한 TypeScript 타입 정의
import { BaseAPIResponse } from './api.types';
import { Difficulty } from './quiz.types';

/**
 * 퀵 리플라이 버튼
 */
export interface QuickReply {
  text: string;
  action?: string;
}

/**
 * 대화 메시지
 */
export interface ConversationMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

/**
 * 생성된 문제 데이터
 */
export interface GeneratedQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  concept: string;
  difficulty: Difficulty;
}

/**
 * Step 1: 진단 요약 API 요청
 */
export interface DiagnosisSummaryRequest {
  learnerID: string;
  sessionID: string;
  testID: string;
  grade: string;
  gender: string;
}

/**
 * Step 1: 진단 요약 API 응답
 */
export interface DiagnosisSummaryResponse extends BaseAPIResponse {
  feedback: string;
  conversation_history?: ConversationMessage[];
  weakest_concepts?: string[];
  total_questions?: number;
  correct_count?: number;
  quick_replies?: QuickReply[];
}

/**
 * Step 2: 개별 문항 피드백 API 요청
 */
export interface ItemFeedbackRequest {
  learnerID: string;
  sessionID: string;
  testID: string;
  assessmentItemID: string;
  user_message: string;
  conversation_history?: ConversationMessage[] | undefined;
}

/**
 * Step 2: 개별 문항 피드백 API 응답
 */
export interface ItemFeedbackResponse extends BaseAPIResponse {
  feedback: string;
  conversation_history?: ConversationMessage[] | undefined;
  generated_question_data?: GeneratedQuestion | undefined;
  quick_replies?: QuickReply[] | undefined;
}

/**
 * Step 3: 힌트 제공 API 요청
 */
export interface HintProvisionRequest {
  learnerID: string;
  sessionID: string;
  testID: string;
  assessmentItemID: string;
  user_message: string;
  conversation_history?: ConversationMessage[] | undefined;
}

/**
 * Step 3: 힌트 제공 API 응답
 */
export interface HintProvisionResponse extends BaseAPIResponse {
  feedback: string;
  conversation_history?: ConversationMessage[];
  generated_question_data?: GeneratedQuestion;
  quick_replies?: QuickReply[];
}

/**
 * 통합 튜터 API 응답 타입
 */
export interface TutorAPIResponse extends BaseAPIResponse {
  feedback: string;
  conversation_history?: ConversationMessage[];
  generated_question_data?: GeneratedQuestion;
  weakest_concepts?: string[];
  total_questions?: number;
  correct_count?: number;
  quick_replies?: QuickReply[];
}

/**
 * 튜터 세션 상태
 */
export interface TutorSessionState {
  currentStep: 1 | 2 | 3;
  learnerID: string;
  sessionID: string;
  testID: string;
  grade: string;
  gender: string;
  conversationHistory: ConversationMessage[];
  isLoading: boolean;
  error: string | null;
}

/**
 * 채팅 메시지 확장 (quick replies 포함)
 */
export interface TutorChatMessage {
  id: string;
  sender: 'user' | 'tutor';
  content: string;
  timestamp: Date;
  quickReplies?: QuickReply[] | undefined;
  actions?: Array<{
    label: string;
    action: string;
  }> | undefined;
}

/**
 * 성별 타입
 */
export type Gender = 'M' | 'F';

/**
 * 튜터 단계 타입
 */
export type TutorStep = 1 | 2 | 3;