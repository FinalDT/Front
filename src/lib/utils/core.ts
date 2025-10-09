// 핵심 유틸리티 함수들

import { type ClassValue, clsx } from 'clsx';

/**
 * 클래스 이름을 병합하는 유틸리티 함수
 * clsx를 래핑하여 조건부 클래스 이름 결합 지원
 *
 * @param inputs - 병합할 클래스 이름들 (문자열, 객체, 배열 등)
 * @returns 병합된 클래스 이름 문자열
 *
 * @example
 * cn('btn', 'btn-primary') // 'btn btn-primary'
 * cn('btn', { 'btn-active': isActive }) // 'btn btn-active' (if isActive is true)
 * cn('btn', ['btn-primary', 'btn-lg']) // 'btn btn-primary btn-lg'
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/**
 * UUID 형식의 고유 ID를 생성합니다
 * 테스트 데이터나 임시 ID가 필요할 때 사용
 *
 * @returns 고유한 ID 문자열
 */
export function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

/**
 * 지정된 시간만큼 비동기 지연을 생성합니다
 * async/await와 함께 사용하여 테스트나 애니메이션 타이밍 조절
 *
 * @param ms - 지연 시간 (밀리초)
 * @returns Promise<void>
 *
 * @example
 * await delay(1000); // 1초 대기
 */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * 배열에서 무작위로 하나의 요소를 선택합니다
 * @param array - 선택할 배열
 * @returns 무작위로 선택된 요소
 * @throws 빈 배열인 경우 에러 발생
 */
export function randomChoice<T>(array: T[]): T {
  if (array.length === 0) {
    throw new Error('Cannot choose from empty array');
  }
  return array[Math.floor(Math.random() * array.length)]!;
}

/**
 * 배열을 무작위로 섞습니다 (Fisher-Yates 알고리즘)
 * 원본 배열은 변경하지 않고 새로운 배열을 반환
 *
 * @param array - 섞을 배열
 * @returns 섞인 새로운 배열
 */
export function shuffle<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = shuffled[i]!;
    shuffled[i] = shuffled[j]!;
    shuffled[j] = temp;
  }
  return shuffled;
}
