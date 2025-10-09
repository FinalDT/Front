// 데이터 포맷팅 및 변환 유틸리티

import type { Grade, Semester, UserAnswer, BlobStorageData } from '@/types/quiz.types';

/**
 * 현재 날짜 기준으로 학기를 계산합니다
 * @param date - 기준 날짜 (기본값: 현재 날짜)
 * @returns 1학기 또는 2학기
 */
export function getCurrentSemester(date: Date = new Date()): Semester {
  const month = date.getMonth() + 1; // 0-based to 1-based

  // 3월~8월: 1학기, 9월~2월: 2학기
  if (month >= 3 && month <= 8) {
    return 1;
  } else {
    return 2;
  }
}

/**
 * 학년을 숫자로 변환 (백엔드 전송용)
 * @param grade - 한국식 학년 (중1, 중2, 중3)
 * @returns 숫자 학년 (1, 2, 3)
 */
export function gradeToNumber(grade: Grade): number {
  switch (grade) {
    case '중1':
      return 1;
    case '중2':
      return 2;
    case '중3':
      return 3;
    default:
      return 2;
  }
}

/**
 * 숫자를 학년으로 변환
 * @param num - 숫자 학년 (1, 2, 3)
 * @returns 한국식 학년 (중1, 중2, 중3)
 */
export function numberToGrade(num: number): Grade {
  switch (num) {
    case 1:
      return '중1';
    case 2:
      return '중2';
    case 3:
      return '중3';
    default:
      return '중2';
  }
}

/**
 * 학년을 국제식 학년으로 변환
 * @param grade - 한국식 학년 (중1, 중2, 중3)
 * @returns 국제식 학년 (7, 8, 9)
 */
export function gradeToInternationalGrade(grade: Grade): number {
  switch (grade) {
    case '중1':
      return 7;
    case '중2':
      return 8;
    case '중3':
      return 9;
    default:
      return 8;
  }
}

/**
 * learnerID 생성 (학년별로 A07, A08, A09로 시작)
 * @param grade - 한국식 학년
 * @returns learnerID 형식 문자열 (예: A070000586)
 */
export function generateLearnerID(grade: Grade): string {
  const internationalGrade = gradeToInternationalGrade(grade);
  return `A${internationalGrade.toString().padStart(2, '0')}0000586`;
}

/**
 * testID 생성 (타임스탬프 + 랜덤 문자열)
 * @returns 고유한 testID
 */
export function generateTestID(): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  return `T${timestamp}${random}`.toUpperCase();
}

/**
 * learnerProfile 생성 (F;S01;{국제학년})
 * @param grade - 한국식 학년
 * @returns learnerProfile 형식 문자열 (예: F;S01;8)
 */
export function generateLearnerProfile(grade: Grade): string {
  const internationalGrade = gradeToInternationalGrade(grade);
  return `F;S01;${internationalGrade}`;
}

/**
 * Timestamp를 블롭 스토리지 형식으로 변환
 * @param date - 변환할 날짜
 * @returns YYYY-MM-DD HH:MM:SS 형식의 문자열
 */
export function formatTimestampForBlob(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

/**
 * Event Hub용 타임스탬프 포맷 함수
 * @param date - 변환할 날짜
 * @returns YYYY-MM-DD HH:MM:SS 형식의 문자열
 */
export function formatTimestampForEventHub(date: Date): string {
  return formatTimestampForBlob(date); // 동일한 포맷 사용
}

/**
 * 단일 사용자 답변을 블롭 스토리지 형식으로 변환
 * @param userAnswer - 사용자 답변 객체
 * @param grade - 학년
 * @param testID - 테스트 ID
 * @returns 블롭 스토리지 데이터 객체
 */
export function convertAnswerToBlobData(
  userAnswer: UserAnswer,
  grade: Grade,
  testID: string
): BlobStorageData {
  return {
    learnerID: generateLearnerID(grade),
    learnerProfile: generateLearnerProfile(grade),
    testID: testID,
    assessmentItemID: userAnswer.questionId,
    answerCode: userAnswer.isCorrect ? '1' : '0',
    Timestamp: formatTimestampForBlob(userAnswer.answeredAt),
  };
}

/**
 * 퀴즈 결과 전체를 블롭 스토리지 형식으로 변환
 * @param answers - 사용자 답변 배열
 * @param grade - 학년
 * @returns 블롭 스토리지 데이터 배열
 */
export function convertQuizResultsToBlobData(
  answers: UserAnswer[],
  grade: Grade
): BlobStorageData[] {
  const testID = generateTestID();

  return answers.map((answer) => convertAnswerToBlobData(answer, grade, testID));
}

/**
 * 블롭 스토리지 데이터를 콘솔에 출력 (개발용)
 * @param blobData - 출력할 블롭 데이터 배열
 * @param label - 콘솔 출력 레이블 (선택적)
 */
export function logBlobData(blobData: BlobStorageData[], label?: string): void {
  if (typeof window === 'undefined') return;

  console.group(`🔄 ${label || 'Blob Storage Data'}`);
  console.table(blobData);
  console.log('📋 Raw JSON:');
  blobData.forEach((item, index) => {
    console.log(`[${index + 1}]`, JSON.stringify(item, null, 2));
  });
  console.groupEnd();
}

/**
 * LaTeX 및 특수 문자를 정리합니다
 * @param text - 정리할 텍스트
 * @returns 정리된 텍스트
 */
function sanitizeText(text: string): string {
  if (!text) return text;

  return (
    text
      // LaTeX 수식 정리: \\1 → \
      .replace(/\\\\1/g, '\\')
      .replace(/\\\\(\d+)/g, '\\$1')

      // 중괄호 정리: \{ → {, \} → }
      .replace(/\\{/g, '{')
      .replace(/\\}/g, '}')

      // 기타 LaTeX 명령어 정리
      .replace(/\\text\{([^}]+)\}/g, '$1')
      .replace(/\\mathrm\{([^}]+)\}/g, '$1')
      .replace(/\\rm\{([^}]+)\}/g, '$1')

      // 불필요한 백슬래시 제거
      .replace(/\\(\s)/g, '$1')

      // 연속된 공백 정리
      .replace(/\s+/g, ' ')
      .trim()
  );
}

/**
 * 퀴즈 텍스트들의 LaTeX 및 특수 문자를 정리합니다
 * @param question - 문제 텍스트
 * @param choices - 선택지 배열
 * @param explanation - 해설 텍스트 (선택적)
 * @returns 정리된 문제, 선택지, 해설 객체
 */
export function sanitizeQuizTexts(
  question: string,
  choices: string[],
  explanation?: string | undefined
): {
  question: string;
  choices: string[];
  explanation?: string | undefined;
} {
  const result: {
    question: string;
    choices: string[];
    explanation?: string | undefined;
  } = {
    question: sanitizeText(question),
    choices: choices.map((choice) => sanitizeText(choice)),
  };

  if (explanation) {
    result.explanation = sanitizeText(explanation);
  }

  return result;
}

/**
 * 접근성을 위해 텍스트를 포맷팅합니다
 * @param text - 포맷팅할 텍스트
 * @returns 접근성 개선된 텍스트
 */
export function formatAccessibleText(text: string): string {
  return text.replace(/[_-]/g, ' ').toLowerCase();
}
