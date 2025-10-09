// API 공통 타입 정의
// 모든 API 응답에서 공통으로 사용되는 타입들을 정의합니다.

/**
 * API 응답의 기본 구조
 */
export interface BaseAPIResponse {
  success: boolean;
  message?: string;
  status_code?: number;
}

/**
 * 페이지네이션된 응답 구조
 */
export interface PaginatedResponse<T> extends BaseAPIResponse {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
  };
}

/**
 * 에러 응답 구조
 */
export interface APIError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
  timestamp?: string;
}

/**
 * API 응답 상태
 */
export type APIStatus = 'idle' | 'loading' | 'success' | 'error';

/**
 * API 호출 옵션
 */
export interface APICallOptions extends Omit<RequestInit, 'body'> {
  revalidate?: number;
  tags?: string[];
  retries?: number;
  retryDelay?: number;
  timeout?: number;
  body?: BodyInit | null;
}

/**
 * 재시도 설정
 */
export interface RetryConfig {
  attempts: number;
  delay: number;
  backoffMultiplier?: number;
}
