// 퀴즈 생성 API 클라이언트

import { post } from './client';
import {
  QuizQuestion,
  QuizGenerationResponse,
  APIQuestion,
  Grade,
  Difficulty,
} from '@/types/quiz.types';
import { API_BASE_URLS, API_ENDPOINTS, API_TIMEOUTS } from '@/lib/constants/api';
import { mockQuizQuestions } from '@/lib/mockData';
import { numberToGrade } from '@/lib/utils';

/**
 * 정답 문자열을 인덱스로 변환
 * @param answer - 정답 문자열 (①, ②, ③, ④)
 * @returns 인덱스 (0, 1, 2, 3)
 */
function convertAnswerToIndex(answer: string): number {
  const answerMap: Record<string, number> = {
    '①': 0,
    '②': 1,
    '③': 2,
    '④': 3,
  };

  return answerMap[answer] ?? 0;
}

/**
 * 난이도 변환
 * @param difficultyBand - API 난이도 (상/중/하)
 * @returns QuizQuestion 난이도 (hard/medium/easy)
 */
function convertDifficulty(difficultyBand: string): Difficulty {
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
 * 학년 변환
 * @param grade - API 학년 (7, 8, 9)
 * @returns 한국식 학년 (중1, 중2, 중3)
 */
function convertGrade(grade: number): Grade {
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

/**
 * API Question을 QuizQuestion 형태로 변환
 * @param apiQuestion - API에서 받은 APIQuestion 객체
 * @returns QuizQuestion 형태로 변환된 객체
 */
export function convertApiQuestionToQuizQuestion(apiQuestion: APIQuestion): QuizQuestion {
  // 정답 문자열을 인덱스로 변환
  const answerIndex = convertAnswerToIndex(apiQuestion.answer);

  // 난이도 변환
  const difficulty = convertDifficulty(apiQuestion.metadata.difficulty_band);

  // 학년 변환
  const grade = convertGrade(apiQuestion.metadata.grade);

  return {
    id: apiQuestion.assessmentItemID,
    question: apiQuestion.question_text,
    options: apiQuestion.choices,
    correctAnswer: answerIndex,
    concept: apiQuestion.concept_name,
    difficulty: difficulty,
    type: '객관식',
    ...(apiQuestion.svg_content && { imageSvg: apiQuestion.svg_content }),
    imageAlt: `${apiQuestion.concept_name} 관련 문제 이미지`,
    hint: apiQuestion.explanation,
    explanation: apiQuestion.explanation,
    timestamp: new Date(),
  };
}

/**
 * 타입 가드: QuizGenerationResponse 검증
 */
export function isQuizGenerationResponse(data: unknown): data is QuizGenerationResponse {
  if (typeof data !== 'object' || data === null) return false;

  const response = data as Partial<QuizGenerationResponse>;

  return (
    typeof response.success === 'boolean' &&
    Array.isArray(response.generated_questions) &&
    typeof response.total_generated === 'number'
  );
}

/**
 * API 호출 실패 시 사용할 폴백 문제 데이터
 * @param grade - 학년 (1, 2, 3)
 * @returns QuizQuestion[] - mock 데이터
 */
function getFallbackQuestions(grade: number): QuizQuestion[] {
  const gradeKey = numberToGrade(grade);
  const mockQuestions = mockQuizQuestions[gradeKey];

  if (!mockQuestions || mockQuestions.length === 0) {
    // 기본 문제가 없으면 중2 문제 사용
    return mockQuizQuestions['중2'] || [];
  }

  return mockQuestions;
}

/**
 * 퀴즈 문제 생성 API 호출
 * @param grade - 학년 (1, 2, 3)
 * @param semester - 학기 (1, 2) - 현재 API에서는 사용하지 않음
 * @returns Promise<QuizQuestion[]>
 *
 * ⚠️ 현재는 Mock 데이터를 우선 사용합니다.
 * 백엔드 API가 안정화되면 API_FIRST 모드로 변경하세요.
 */
export async function generateQuestions(
  grade: number,
  semester: number
): Promise<QuizQuestion[]> {
  // 🎯 우선순위 1: Mock 데이터 사용
  console.log('📦 Mock 데이터 우선 모드: 로컬 문제 데이터를 사용합니다.');
  const mockQuestions = getFallbackQuestions(grade);

  // 백그라운드에서 API 호출 시도 (선택사항 - 로깅용)
  // 실제 데이터는 반환하지 않고 API 상태만 확인
  try {
    const url = `${API_BASE_URLS.QUIZ}${API_ENDPOINTS.QUIZ.GENERATE}?grade=${grade}`;

    // 비동기로 API 호출 시도 (결과를 기다리지 않음)
    post<QuizGenerationResponse>(
      url,
      undefined,
      {
        cache: 'no-store',
        timeout: 2000, // 짧은 타임아웃
        retries: 0, // 재시도 없음
      }
    )
      .then((result) => {
        console.log('✅ 백엔드 API 정상 작동 확인:', result.total_generated, '개 문제 생성 가능');
      })
      .catch((error) => {
        console.warn('⚠️ 백엔드 API 비활성화 상태:', error.message);
      });
  } catch (error) {
    // 백그라운드 체크 실패는 무시
  }

  // Mock 데이터 즉시 반환
  return mockQuestions;
}

/**
 * API 우선 모드로 문제 생성 (백엔드 안정화 후 사용)
 * @deprecated 현재는 사용하지 않음 - generateQuestions가 mock 우선
 */
export async function generateQuestionsFromAPI(
  grade: number,
  semester: number
): Promise<QuizQuestion[]> {
  try {
    const url = `${API_BASE_URLS.QUIZ}${API_ENDPOINTS.QUIZ.GENERATE}?grade=${grade}`;

    const result = await post<QuizGenerationResponse>(
      url,
      undefined,
      {
        cache: 'no-store',
        timeout: API_TIMEOUTS.QUIZ_GENERATION,
      }
    );

    if (!result.success || !result.generated_questions) {
      throw new Error(result.message || '문제 생성에 실패했습니다.');
    }

    // API 응답을 QuizQuestion 형태로 변환
    const convertedQuestions = result.generated_questions.map(
      convertApiQuestionToQuizQuestion
    );

    return convertedQuestions;
  } catch (error) {
    console.error('문제 생성 API 호출 실패:', error);

    // API 호출 실패 시 mock 데이터로 폴백
    console.warn('API 호출 실패로 인해 mock 데이터를 사용합니다.');
    return getFallbackQuestions(grade);
  }
}

/**
 * 특정 개념의 문제 생성 (미래 확장용)
 */
export async function generateQuestionsByConcept(
  grade: number,
  concepts: string[]
): Promise<QuizQuestion[]> {
  // TODO: 백엔드 API 개발 시 구현
  console.warn('개념별 문제 생성은 아직 구현되지 않았습니다.');
  return generateQuestions(grade, 1);
}

/**
 * 난이도별 문제 생성 (미래 확장용)
 */
export async function generateQuestionsByDifficulty(
  grade: number,
  difficulty: Difficulty
): Promise<QuizQuestion[]> {
  // TODO: 백엔드 API 개발 시 구현
  console.warn('난이도별 문제 생성은 아직 구현되지 않았습니다.');
  return generateQuestions(grade, 1);
}
