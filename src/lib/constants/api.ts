// API 관련 상수 정의

/**
 * API 기본 URL
 * 환경 변수로 관리하며, 로컬 개발 시 기본값 사용
 */
export const API_BASE_URLS = {
  // 퀴즈 생성 API (로컬)
  QUIZ: process.env.NEXT_PUBLIC_QUIZ_API_URL || 'http://localhost:7071/api',

  // 튜터 API (Azure)
  TUTOR: process.env.NEXT_PUBLIC_TUTOR_API_URL || 'https://1dt-final-llm.azurewebsites.net/api',
} as const;

/**
 * API 엔드포인트
 */
export const API_ENDPOINTS = {
  // 퀴즈 관련
  QUIZ: {
    GENERATE: '/create_by_view_rag_personalized',
  },

  // 튜터 관련
  TUTOR: {
    DIAGNOSIS_SUMMARY: '/tutor_diagnosis_summary',
    ITEM_FEEDBACK: '/tutor_item_feedback',
    HINT_PROVISION: '/tutor_hint_provision',
  },
} as const;

/**
 * API 재시도 설정
 */
export const API_RETRY_CONFIG = {
  /** 최대 재시도 횟수 */
  MAX_ATTEMPTS: 3,

  /** 초기 재시도 대기 시간 (ms) */
  INITIAL_DELAY: 1000,

  /** 지수적 백오프 배수 */
  BACKOFF_MULTIPLIER: 2,

  /** 최대 재시도 대기 시간 (ms) */
  MAX_DELAY: 10000,
} as const;

/**
 * API 타임아웃 설정 (ms)
 */
export const API_TIMEOUTS = {
  /** 기본 타임아웃 */
  DEFAULT: 30000, // 30초

  /** 퀴즈 생성 타임아웃 (시간이 오래 걸릴 수 있음) */
  QUIZ_GENERATION: 60000, // 60초

  /** 튜터 응답 타임아웃 */
  TUTOR_RESPONSE: 45000, // 45초
} as const;

/**
 * 캐시 재검증 시간 (초)
 */
export const CACHE_REVALIDATION = {
  /** 정적 데이터 (거의 변하지 않음) */
  STATIC: false, // 캐시 무제한

  /** 주기적 갱신 데이터 */
  PERIODIC: 300, // 5분

  /** 사용자 데이터 */
  USER_DATA: 60, // 1분

  /** 퀴즈 데이터 */
  QUIZ_DATA: 600, // 10분

  /** 실시간 데이터 (캐시 안 함) */
  REALTIME: 0,
} as const;

/**
 * HTTP 상태 코드
 */
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
} as const;

/**
 * API 에러 코드
 */
export const API_ERROR_CODES = {
  NETWORK_ERROR: 'NETWORK_ERROR',
  TIMEOUT: 'TIMEOUT',
  SERVER_ERROR: 'SERVER_ERROR',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  UNAUTHORIZED: 'UNAUTHORIZED',
  NOT_FOUND: 'NOT_FOUND',
  RATE_LIMIT: 'RATE_LIMIT',
  UNKNOWN: 'UNKNOWN',
} as const;

/**
 * API 에러 메시지
 */
export const API_ERROR_MESSAGES = {
  [API_ERROR_CODES.NETWORK_ERROR]: '네트워크 연결을 확인해주세요.',
  [API_ERROR_CODES.TIMEOUT]: '요청 시간이 초과되었습니다. 다시 시도해주세요.',
  [API_ERROR_CODES.SERVER_ERROR]: '서버에서 오류가 발생했습니다.',
  [API_ERROR_CODES.VALIDATION_ERROR]: '입력 데이터가 올바르지 않습니다.',
  [API_ERROR_CODES.UNAUTHORIZED]: '인증이 필요합니다.',
  [API_ERROR_CODES.NOT_FOUND]: '요청한 데이터를 찾을 수 없습니다.',
  [API_ERROR_CODES.RATE_LIMIT]: '너무 많은 요청이 발생했습니다. 잠시 후 다시 시도해주세요.',
  [API_ERROR_CODES.UNKNOWN]: '알 수 없는 오류가 발생했습니다.',
} as const;
