// 공통 API 클라이언트
// 재시도 로직, 에러 처리, 로깅을 포함한 통합 fetch 함수

import { APICallOptions, APIError } from '@/types/api.types';
import {
  API_RETRY_CONFIG,
  API_TIMEOUTS,
  API_ERROR_CODES,
  API_ERROR_MESSAGES,
  HTTP_STATUS,
} from '@/lib/constants/api';

/**
 * API 에러 클래스
 */
export class ApiError extends Error implements APIError {
  code: string;
  details?: Record<string, unknown>;
  timestamp?: string;
  statusCode?: number;

  constructor(
    message: string,
    code: string = API_ERROR_CODES.UNKNOWN,
    statusCode?: number,
    details?: Record<string, unknown>
  ) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    if (statusCode !== undefined) this.statusCode = statusCode;
    if (details !== undefined) this.details = details;
    this.timestamp = new Date().toISOString();
  }
}

/**
 * 지수적 백오프 계산
 */
function calculateBackoff(attempt: number): number {
  const delay = API_RETRY_CONFIG.INITIAL_DELAY * Math.pow(API_RETRY_CONFIG.BACKOFF_MULTIPLIER, attempt);
  return Math.min(delay, API_RETRY_CONFIG.MAX_DELAY);
}

/**
 * 재시도 가능한 에러인지 확인
 */
function isRetryableError(error: unknown): boolean {
  if (error instanceof ApiError) {
    // 5xx 서버 에러는 재시도
    if (error.statusCode && error.statusCode >= 500) {
      return true;
    }
    // 네트워크 에러는 재시도
    if (error.code === API_ERROR_CODES.NETWORK_ERROR) {
      return true;
    }
    // 타임아웃은 재시도
    if (error.code === API_ERROR_CODES.TIMEOUT) {
      return true;
    }
  }
  return false;
}

/**
 * HTTP 상태 코드에서 에러 코드 생성
 */
function getErrorCodeFromStatus(status: number): string {
  switch (status) {
    case HTTP_STATUS.BAD_REQUEST:
      return API_ERROR_CODES.VALIDATION_ERROR;
    case HTTP_STATUS.UNAUTHORIZED:
    case HTTP_STATUS.FORBIDDEN:
      return API_ERROR_CODES.UNAUTHORIZED;
    case HTTP_STATUS.NOT_FOUND:
      return API_ERROR_CODES.NOT_FOUND;
    case HTTP_STATUS.INTERNAL_SERVER_ERROR:
    case HTTP_STATUS.SERVICE_UNAVAILABLE:
      return API_ERROR_CODES.SERVER_ERROR;
    default:
      return API_ERROR_CODES.UNKNOWN;
  }
}

/**
 * 타임아웃을 포함한 fetch
 */
async function fetchWithTimeout(
  url: string,
  options: RequestInit,
  timeout: number
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);

    if (error instanceof Error && error.name === 'AbortError') {
      throw new ApiError(
        API_ERROR_MESSAGES[API_ERROR_CODES.TIMEOUT],
        API_ERROR_CODES.TIMEOUT
      );
    }

    throw error;
  }
}

/**
 * 재시도 로직이 포함된 API 호출
 */
export async function apiClient<T = unknown>(
  url: string,
  options: APICallOptions = {}
): Promise<T> {
  const {
    retries = API_RETRY_CONFIG.MAX_ATTEMPTS,
    retryDelay,
    ...fetchOptions
  } = options;

  let lastError: ApiError | undefined;
  let attempt = 0;

  while (attempt <= retries) {
    try {
      console.log(`🔄 API 호출 시도 ${attempt + 1}/${retries + 1}: ${url}`);

      // 타임아웃 설정
      const timeout = (fetchOptions as { timeout?: number }).timeout || API_TIMEOUTS.DEFAULT;

      // fetch 요청
      const {body, ...restFetchOptions} = fetchOptions;
      const response = await fetchWithTimeout(url, {
        ...restFetchOptions,
        ...(body !== undefined ? { body } : {}),
        headers: {
          'Content-Type': 'application/json',
          ...fetchOptions.headers,
        },
      }, timeout);

      // 성공 응답
      if (response.ok) {
        console.log(`✅ API 호출 성공: ${url}`);
        const data = await response.json();
        return data as T;
      }

      // 에러 응답
      const errorCode = getErrorCodeFromStatus(response.status);
      const errorMessage = (API_ERROR_MESSAGES as Record<string, string>)[errorCode] || `HTTP ${response.status}: ${response.statusText}`;

      let errorDetails: Record<string, unknown> | undefined;
      try {
        errorDetails = await response.json();
      } catch {
        // JSON 파싱 실패 시 무시
      }

      throw new ApiError(
        errorMessage,
        errorCode,
        response.status,
        errorDetails
      );

    } catch (error) {
      console.warn(`❌ API 호출 실패 (시도 ${attempt + 1}):`, error);

      // ApiError가 아니면 변환
      if (!(error instanceof ApiError)) {
        lastError = new ApiError(
          error instanceof Error ? error.message : '알 수 없는 오류',
          API_ERROR_CODES.NETWORK_ERROR
        );
      } else {
        lastError = error;
      }

      // 재시도 가능한지 확인
      if (attempt < retries && isRetryableError(lastError)) {
        const delay = retryDelay || calculateBackoff(attempt);
        console.log(`⏳ ${delay}ms 후 재시도...`);
        await new Promise(resolve => setTimeout(resolve, delay));
        attempt++;
      } else {
        // 재시도 불가능하거나 최대 시도 횟수 초과
        break;
      }
    }
  }

  // 모든 재시도 실패
  if (!lastError) {
    lastError = new ApiError('알 수 없는 오류가 발생했습니다.', API_ERROR_CODES.UNKNOWN);
  }
  console.error(`💥 API 호출 최종 실패: ${url}`, lastError);
  throw lastError;
}

/**
 * GET 요청
 */
export async function get<T = unknown>(
  url: string,
  options?: APICallOptions
): Promise<T> {
  return apiClient<T>(url, {
    ...options,
    method: 'GET',
  });
}

/**
 * POST 요청
 */
export async function post<T = unknown>(
  url: string,
  data?: unknown,
  options?: APICallOptions
): Promise<T> {
  return apiClient<T>(url, {
    ...options,
    method: 'POST',
    body: data ? JSON.stringify(data) : null,
  });
}

/**
 * PUT 요청
 */
export async function put<T = unknown>(
  url: string,
  data?: unknown,
  options?: APICallOptions
): Promise<T> {
  return apiClient<T>(url, {
    ...options,
    method: 'PUT',
    body: data ? JSON.stringify(data) : null,
  });
}

/**
 * DELETE 요청
 */
export async function del<T = unknown>(
  url: string,
  options?: APICallOptions
): Promise<T> {
  return apiClient<T>(url, {
    ...options,
    method: 'DELETE',
  });
}

/**
 * PATCH 요청
 */
export async function patch<T = unknown>(
  url: string,
  data?: unknown,
  options?: APICallOptions
): Promise<T> {
  return apiClient<T>(url, {
    ...options,
    method: 'PATCH',
    body: data ? JSON.stringify(data) : null,
  });
}
