// 데이터 검증 유틸리티

import type { Grade } from '@/types/quiz.types';

/**
 * 학년 선택이 유효한지 검증합니다
 * @param grade - 검증할 학년 문자열
 * @returns 유효한 학년인지 여부
 */
export function isValidGrade(grade: string): grade is Grade {
  return ['중1', '중2', '중3'].includes(grade);
}
