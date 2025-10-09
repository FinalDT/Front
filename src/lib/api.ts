// ⚠️ DEPRECATED: 이 파일은 하위 호환성을 위해 유지됩니다.
// 새 코드는 @/lib/api/quiz-api 또는 @/lib/api/tutor-api를 사용하세요.

import { APICallOptions } from '@/types/api.types';
import type {
  QuizQuestion,
  UserAnswer,
  BlobStorageData
} from '@/types/quiz.types';

// 새로운 API 클라이언트로 re-export
export { generateQuestions } from '@/lib/api/quiz-api';

export interface ApiOptions extends RequestInit {
  revalidate?: number;
  tags?: string[];
}

/**
 * 정적 데이터 페칭 (거의 변하지 않는 데이터)
 * - 기본 캐시, 무효화는 태그로 관리
 */
export async function fetchStatic<T>(url: string, options?: ApiOptions): Promise<T> {
  const response = await fetch(url, {
    ...options,
    cache: 'force-cache',
    next: {
      tags: options?.tags || ['static'],
    }
  });
  
  if (!response.ok) {
    throw new Error(`Static fetch failed: ${response.status}`);
  }
  
  return response.json();
}

/**
 * 주기적 갱신 데이터 페칭 (5분마다 갱신)
 * - 사용자 대시보드, 학습 진도 등
 */
export async function fetchPeriodic<T>(url: string, options?: ApiOptions): Promise<T> {
  const response = await fetch(url, {
    ...options,
    next: {
      revalidate: options?.revalidate || 300, // 5분
      tags: options?.tags || ['periodic'],
    }
  });
  
  if (!response.ok) {
    throw new Error(`Periodic fetch failed: ${response.status}`);
  }
  
  return response.json();
}

/**
 * 실시간 데이터 페칭 (항상 최신)
 * - 채팅 메시지, 실시간 알림 등
 */
export async function fetchRealtime<T>(url: string, options?: ApiOptions): Promise<T> {
  const response = await fetch(url, {
    ...options,
    cache: 'no-store',
    next: {
      tags: options?.tags || ['realtime'],
    }
  });
  
  if (!response.ok) {
    throw new Error(`Realtime fetch failed: ${response.status}`);
  }
  
  return response.json();
}

/**
 * 사용자별 데이터 페칭 (1분마다 갱신)
 * - 개인화 컨텍스트, 설정 등
 */
export async function fetchUserData<T>(url: string, userId: string, options?: ApiOptions): Promise<T> {
  const response = await fetch(url, {
    ...options,
    next: {
      revalidate: options?.revalidate || 60, // 1분
      tags: options?.tags || [`user:${userId}`, 'user-data'],
    }
  });
  
  if (!response.ok) {
    throw new Error(`User data fetch failed: ${response.status}`);
  }
  
  return response.json();
}

/**
 * 퀴즈/문제 데이터 페칭 (10분마다 갱신)
 * - 문제 세트, 난이도별 문제 등
 */
export async function fetchQuizData<T>(url: string, grade: string, options?: ApiOptions): Promise<T> {
  const response = await fetch(url, {
    ...options,
    next: {
      revalidate: options?.revalidate || 600, // 10분
      tags: options?.tags || [`quiz:${grade}`, 'quiz-data'],
    }
  });
  
  if (!response.ok) {
    throw new Error(`Quiz data fetch failed: ${response.status}`);
  }
  
  return response.json();
}

// 캐시 무효화 유틸리티
export const cacheUtils = {
  // 사용자 데이터 무효화
  invalidateUser: (userId: string) => {
    if (typeof window === 'undefined') {
      // 서버 사이드에서만 실행
    }
  },

  // 퀴즈 데이터 무효화
  invalidateQuiz: (grade?: string) => {
    if (typeof window === 'undefined') {
      // 서버 사이드에서만 실행
    }
  },

  // 특정 경로 무효화
  invalidatePath: (path: string) => {
    if (typeof window === 'undefined') {
      // 서버 사이드에서만 실행
    }
  }
};

// 타입 안전한 API 응답 검증 (zod 스키마 사용 예정)
export function validateResponse<T>(data: unknown, validator?: (data: unknown) => data is T): T {
  if (validator && !validator(data)) {
    throw new Error('Invalid API response format');
  }
  return data as T;
}

// 기존 문제 생성 API 관련 타입들 (호환성 유지)
export interface GenerateQuestionsRequest {
  grade: number;
  semester: number;
}

export interface GenerateQuestionsResponse {
  questions: QuizQuestion[];
  success: boolean;
  message?: string;
}

// 하위 호환성을 위한 re-export
export { convertApiQuestionToQuizQuestion } from '@/lib/api/quiz-api';

// ⚠️ DEPRECATED: 아래 함수들은 더 이상 사용되지 않습니다.
// @/lib/api/quiz-api를 직접 사용하세요.

import type { APIQuestion } from '@/types/quiz.types';
import { mockQuizQuestions } from './mockData';
import { numberToGrade } from './utils';

/**
 * @deprecated Use convertApiQuestionToQuizQuestion from @/lib/api/quiz-api
 */
function _convertApiQuestionToQuizQuestion(apiQuestion: APIQuestion): QuizQuestion {
  // 정답 문자열을 인덱스로 변환 (① → 0, ② → 1, ③ → 2, ④ → 3)
  const answerIndex = _convertAnswerToIndex(apiQuestion.answer);

  // 난이도 변환 (상/중/하 → easy/medium/hard)
  const difficulty = _convertDifficulty(apiQuestion.metadata.difficulty_band);

  // 학년 변환 (7=중1, 8=중2, 9=중3)
  const grade = _convertGrade(apiQuestion.metadata.grade);
  
  return {
    id: apiQuestion.assessmentItemID,
    question: apiQuestion.question_text,
    options: apiQuestion.choices,
    correctAnswer: answerIndex,
    concept: apiQuestion.concept_name,
    difficulty: difficulty,
    type: '객관식', // API에서 항상 객관식으로 제공
    ...(apiQuestion.svg_content && { imageSvg: apiQuestion.svg_content }),
    imageAlt: `${apiQuestion.concept_name} 관련 문제 이미지`,
    hint: apiQuestion.explanation,
    explanation: apiQuestion.explanation,
    timestamp: new Date()
  };
}

/**
 * @deprecated Internal function - do not use
 */
function _convertAnswerToIndex(answer: string): number {
  const answerMap: Record<string, number> = {
    '①': 0,
    '②': 1,
    '③': 2,
    '④': 3
  };
  
  return answerMap[answer] ?? 0;
}

/**
 * @deprecated Internal function - do not use
 */
function _convertDifficulty(difficultyBand: string): import('@/types/quiz.types').Difficulty {
  switch (difficultyBand) {
    case '상':
      return 'hard';
    case '중':
      return 'medium';
    case '하':
      return 'easy';
    default:
      return 'medium';
  }
}

/**
 * @deprecated Internal function - do not use
 */
function _convertGrade(grade: number): import('@/types/quiz.types').Grade {
  switch (grade) {
    case 7:
      return '중1';
    case 8:
      return '중2';
    case 9:
      return '중3';
    default:
      return '중2';
  }
}

// generateQuestions는 상단에서 re-export됨

/**
 * @deprecated Internal function - do not use
 */
function _getFallbackQuestions(grade: number): QuizQuestion[] {
  const gradeKey = numberToGrade(grade);
  const mockQuestions = mockQuizQuestions[gradeKey];

  if (!mockQuestions || mockQuestions.length === 0) {
    // 기본 문제가 없으면 중2 문제 사용
    return mockQuizQuestions['중2'] || [];
  }

  return mockQuestions;
}

// 타입 가드도 re-export
export { isQuizGenerationResponse } from '@/lib/api/quiz-api';
