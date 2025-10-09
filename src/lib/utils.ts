// ⚠️ DEPRECATED: 이 파일은 하위 호환성을 위해 유지됩니다.
// 새 코드는 @/lib/utils/* 모듈을 직접 사용하세요.
//
// 사용 예:
// import { cn } from '@/lib/utils/core';
// import { storage, session } from '@/lib/utils/storage';
// import { sanitizeSvg } from '@/lib/utils/svg';
// import { formatTimestampForBlob } from '@/lib/utils/format';
// import { isValidGrade } from '@/lib/utils/validation';

import type { Grade, Semester } from '@/types/quiz.types';

// Re-export types for backwards compatibility
export type { Grade, Semester, UserAnswer, BlobStorageData } from '@/types/quiz.types';

// Re-export all utility functions from new modules
export * from './utils/core';
export * from './utils/storage';
export * from './utils/svg';
export * from './utils/format';
export * from './utils/validation';

// ⚠️ DEPRECATED: 아래 코드는 더 이상 사용되지 않습니다.
// 모든 함수가 위에서 re-export되므로 이 파일의 코드는 제거되었습니다.