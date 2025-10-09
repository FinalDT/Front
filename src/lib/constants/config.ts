// 애플리케이션 설정 상수

/**
 * 학년 관련 상수
 */
export const GRADE_CONFIG = {
  /** 지원 학년 목록 */
  SUPPORTED_GRADES: ['중1', '중2', '중3'] as const,

  /** 국제 학년 매핑 (한국 중학교 = 7-9학년) */
  INTERNATIONAL_GRADE_MAP: {
    '중1': 7,
    '중2': 8,
    '중3': 9,
  } as const,

  /** 숫자 학년 매핑 */
  NUMERIC_GRADE_MAP: {
    '중1': 1,
    '중2': 2,
    '중3': 3,
  } as const,
} as const;

/**
 * 학기 관련 상수
 */
export const SEMESTER_CONFIG = {
  /** 1학기 기간 (3월 ~ 8월) */
  FIRST_SEMESTER_MONTHS: [3, 4, 5, 6, 7, 8] as const,

  /** 2학기 기간 (9월 ~ 2월) */
  SECOND_SEMESTER_MONTHS: [9, 10, 11, 12, 1, 2] as const,
} as const;

/**
 * 퀴즈 관련 상수
 */
export const QUIZ_CONFIG = {
  /** 문제당 제한 시간 (초) */
  TIME_LIMIT_PER_QUESTION: 180, // 3분

  /** 기본 문제 개수 */
  DEFAULT_QUESTION_COUNT: 6,

  /** 선택지 개수 */
  CHOICE_COUNT: 4,

  /** 정답 기호 매핑 */
  ANSWER_SYMBOLS: {
    0: '①',
    1: '②',
    2: '③',
    3: '④',
  } as const,
} as const;

/**
 * 튜터 관련 상수
 */
export const TUTOR_CONFIG = {
  /** 튜터 단계 */
  STEPS: {
    DIAGNOSIS_SUMMARY: 1,
    ITEM_FEEDBACK: 2,
    HINT_PROVISION: 3,
  } as const,

  /** learnerID 접미사 */
  LEARNER_ID_SUFFIX: '0000586',

  /** testID 고정값 */
  DEFAULT_TEST_ID: 'A070000001',

  /** 성별 */
  GENDERS: {
    MALE: 'M',
    FEMALE: 'F',
  } as const,
} as const;

/**
 * 로컬 스토리지 키
 */
export const STORAGE_KEYS = {
  /** 인증 사용자 ID */
  AUTH_USER_ID: 'auth_user_id',

  /** 게스트 세션 ID */
  GUEST_SESSION_ID: 'guestSessionId',

  /** 마지막 퀴즈 정보 */
  LAST_QUIZ: 'lastQuiz',

  /** 사용자 설정 */
  USER_SETTINGS: 'user_settings',
} as const;

/**
 * 애니메이션 설정
 */
export const ANIMATION_CONFIG = {
  /** 기본 애니메이션 시간 (ms) */
  DEFAULT_DURATION: 300,

  /** 타이핑 애니메이션 속도 (ms per character) */
  TYPING_SPEED: 30,

  /** 페이지 전환 시간 (ms) */
  PAGE_TRANSITION: 400,
} as const;

/**
 * 디자인 시스템 상수
 */
export const DESIGN_SYSTEM = {
  /** 브루탈리즘 그림자 오프셋 */
  BRUTAL_SHADOW_OFFSET: 4,

  /** 브루탈리즘 테두리 두께 */
  BRUTAL_BORDER_WIDTH: 3,

  /** 최대 컨테이너 너비 (px) */
  MAX_CONTAINER_WIDTH: 1280,
} as const;

/**
 * SVG 이미지 설정
 */
export const SVG_CONFIG = {
  /** 최대 너비 (px) */
  MAX_WIDTH: 500,

  /** 최대 높이 (px) */
  MAX_HEIGHT: 400,
} as const;

/**
 * 환경 변수 타입 안전성
 */
export const ENV = {
  /** 현재 환경 */
  NODE_ENV: process.env.NODE_ENV || 'development',

  /** 프로덕션 여부 */
  IS_PRODUCTION: process.env.NODE_ENV === 'production',

  /** 개발 모드 여부 */
  IS_DEVELOPMENT: process.env.NODE_ENV === 'development',
} as const;
