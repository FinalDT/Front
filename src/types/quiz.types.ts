// 퀴즈 관련 타입 정의
import { BaseAPIResponse } from './api.types';

/**
 * 학년 타입
 */
export type Grade = '중1' | '중2' | '중3';

/**
 * 학기 타입
 */
export type Semester = 1 | 2;

/**
 * 난이도 타입
 */
export type Difficulty = 'easy' | 'medium' | 'hard';

/**
 * 퀴즈 문제 타입
 */
export type QuizType = '객관식' | '주관식' | '서술형';

/**
 * 퀴즈 문제 인터페이스
 */
export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  concept: string;
  difficulty: Difficulty;
  type?: QuizType;
  image?: string;
  imageSvg?: string;
  imageAlt?: string;
  hint?: string;
  isCorrect?: boolean;
  timestamp?: Date | string;
  explanation?: string;
}

/**
 * 퀴즈 문제 메타데이터
 */
export interface QuizMetadata {
  grade: number;
  term: string;
  concept_name: string;
  chapter_name: string;
  difficulty_band: string;
  knowledge_tag: string;
  unit_name: string;
}

/**
 * 백엔드 API Question 타입
 */
export interface APIQuestion {
  assessmentItemID: string;
  concept_name: string;
  question_text: string;
  choices: string[];
  answer: string;
  explanation: string;
  svg_content: string | null;
  skip: boolean;
  id: string;
  metadata: QuizMetadata;
}

/**
 * 학년 정보
 */
export interface GradeInfo {
  korean_grade: number;
  international_grade: number;
  grade_description: string;
}

/**
 * 검증 정보
 */
export interface ValidationInfo {
  validation_passed: boolean;
  validation_errors?: string[];
}

/**
 * 퀴즈 생성 API 응답
 */
export interface QuizGenerationResponse extends BaseAPIResponse {
  generated_questions: APIQuestion[];
  total_generated: number;
  concepts_used: number;
  grade_info: GradeInfo;
  retrieval_strategy?: string;
  target_accuracy_range?: string;
  validation?: ValidationInfo;
}

/**
 * 사용자 답변
 */
export interface UserAnswer {
  questionId: string;
  selectedAnswer: number;
  isCorrect: boolean;
  answeredAt: Date;
}

/**
 * 퀴즈 세션
 */
export interface QuizSession {
  id: string;
  grade: Grade;
  semester: Semester;
  questions: QuizQuestion[];
  answers: UserAnswer[];
  startedAt: Date;
  completedAt?: Date;
}

/**
 * 블롭 스토리지 데이터 (ML/Fabric 대시보드용)
 */
export interface BlobStorageData {
  learnerID: string;
  learnerProfile: string;
  testID: string;
  assessmentItemID: string;
  answerCode: string;
  Timestamp: string;
}
