// 로컬 스토리지 및 세션 관리 유틸리티

/**
 * 로컬 스토리지 헬퍼 함수들
 * SSR 환경을 고려한 안전한 localStorage 접근
 */
export const storage = {
  /**
   * 로컬 스토리지에서 값을 가져옵니다
   * @param key - 스토리지 키
   * @returns 파싱된 값 또는 null
   */
  get: <T = unknown>(key: string): T | null => {
    if (typeof window === 'undefined') return null;
    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : null;
    } catch {
      return null;
    }
  },

  /**
   * 로컬 스토리지에 값을 저장합니다
   * @param key - 스토리지 키
   * @param value - 저장할 값 (자동으로 JSON.stringify 처리)
   */
  set: (key: string, value: unknown): void => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage errors (quota exceeded, etc.)
    }
  },

  /**
   * 로컬 스토리지에서 값을 삭제합니다
   * @param key - 스토리지 키
   */
  remove: (key: string): void => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Ignore removal errors
    }
  },

  /**
   * 로컬 스토리지를 완전히 비웁니다
   */
  clear: (): void => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.clear();
    } catch {
      // Ignore clear errors
    }
  },
};

/**
 * 인증 상태 변경 이벤트 타입
 */
export type AuthChangeEventDetail =
  | { type: 'login'; userId: string }
  | { type: 'logout' };

/**
 * 인증 상태 변경 이벤트를 발생시킵니다
 * @param detail - 이벤트 상세 정보
 */
function dispatchAuthChangeEvent(detail: AuthChangeEventDetail): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('authChange', { detail }));
}

/**
 * 세션 관리 헬퍼 함수들
 * 사용자 인증 상태 관리
 */
export const session = {
  /**
   * 사용자가 인증되었는지 확인합니다
   * @returns 인증 여부
   */
  isAuthenticated: (): boolean => {
    return storage.get('auth_user_id') !== null;
  },

  /**
   * 현재 인증된 사용자 ID를 가져옵니다
   * @returns 사용자 ID 또는 null
   */
  getUserId: (): string | null => {
    return storage.get<string>('auth_user_id');
  },

  /**
   * 사용자를 로그인 처리합니다
   * @param userId - 사용자 ID
   */
  login: (userId: string): void => {
    storage.set('auth_user_id', userId);
    dispatchAuthChangeEvent({ type: 'login', userId });
  },

  /**
   * 사용자를 로그아웃 처리하고 관련 데이터를 삭제합니다
   */
  logout: (): void => {
    storage.remove('auth_user_id');
    storage.remove('guestSessionId');
    storage.remove('lastQuiz');
    dispatchAuthChangeEvent({ type: 'logout' });
  },
};
