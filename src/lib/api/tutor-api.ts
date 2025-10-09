// 튜터 API 클라이언트 - 3단계 워크플로우 구현

import { post } from './client';
import {
  DiagnosisSummaryRequest,
  DiagnosisSummaryResponse,
  ItemFeedbackRequest,
  ItemFeedbackResponse,
  HintProvisionRequest,
  HintProvisionResponse,
  TutorAPIResponse,
  ConversationMessage,
  TutorStep,
  Gender,
} from '@/types/tutor.types';
import { API_BASE_URLS, API_ENDPOINTS, API_TIMEOUTS } from '@/lib/constants/api';
import { TUTOR_CONFIG } from '@/lib/constants/config';

/**
 * Generate learner ID based on grade
 * 학년별 고유 ID 생성 (A07/A08/A09 + 고정 suffix)
 */
export function generateLearnerID(grade: number): string {
  const gradeMap: Record<number, string> = {
    1: `A07${TUTOR_CONFIG.LEARNER_ID_SUFFIX}`, // 중1 = 7학년
    2: `A08${TUTOR_CONFIG.LEARNER_ID_SUFFIX}`, // 중2 = 8학년
    3: `A09${TUTOR_CONFIG.LEARNER_ID_SUFFIX}`, // 중3 = 9학년
  };
  return gradeMap[grade] || `A08${TUTOR_CONFIG.LEARNER_ID_SUFFIX}`;
}

/**
 * Generate session ID in required format
 * Format: rt-YYYYMMDD:first6:learnerID:gender
 */
export function generateSessionID(learnerID: string, gender: Gender = TUTOR_CONFIG.GENDERS.MALE): string {
  const now = new Date();
  const dateString = now.toISOString().slice(0, 10).replace(/-/g, ''); // YYYYMMDD
  return `rt-${dateString}:first6:${learnerID}:${gender}`;
}

/**
 * Step 1: 진단 요약 API 호출
 */
export async function callDiagnosisSummaryAPI(
  request: DiagnosisSummaryRequest
): Promise<DiagnosisSummaryResponse> {
  const url = `${API_BASE_URLS.TUTOR}${API_ENDPOINTS.TUTOR.DIAGNOSIS_SUMMARY}`;

  console.group('📊 Step 1: 진단 요약 API 호출');
  console.log('🎯 Request:', request);

  try {
    const result = await post<DiagnosisSummaryResponse>(
      url,
      request,
      {
        timeout: API_TIMEOUTS.TUTOR_RESPONSE,
      }
    );

    console.log('✅ Response:', result);
    console.groupEnd();

    return result;
  } catch (error) {
    console.error('❌ 진단 요약 API 실패:', error);
    console.groupEnd();
    throw error;
  }
}

/**
 * Step 2: 개별 문항 피드백 API 호출
 */
export async function callItemFeedbackAPI(
  request: ItemFeedbackRequest
): Promise<ItemFeedbackResponse> {
  const url = `${API_BASE_URLS.TUTOR}${API_ENDPOINTS.TUTOR.ITEM_FEEDBACK}`;

  console.group('📝 Step 2: 개별 문항 피드백 API 호출');
  console.log('🎯 Request:', request);

  try {
    const result = await post<ItemFeedbackResponse>(
      url,
      request,
      {
        timeout: API_TIMEOUTS.TUTOR_RESPONSE,
      }
    );

    console.log('✅ Response:', result);
    console.groupEnd();

    return result;
  } catch (error) {
    console.error('❌ 개별 문항 피드백 API 실패:', error);
    console.groupEnd();
    throw error;
  }
}

/**
 * Step 3: 힌트 제공 API 호출
 */
export async function callHintProvisionAPI(
  request: HintProvisionRequest
): Promise<HintProvisionResponse> {
  const url = `${API_BASE_URLS.TUTOR}${API_ENDPOINTS.TUTOR.HINT_PROVISION}`;

  console.group('💡 Step 3: 힌트 제공 API 호출');
  console.log('🎯 Request:', request);

  try {
    const result = await post<HintProvisionResponse>(
      url,
      request,
      {
        timeout: API_TIMEOUTS.TUTOR_RESPONSE,
      }
    );

    console.log('✅ Response:', result);
    console.groupEnd();

    return result;
  } catch (error) {
    console.error('❌ 힌트 제공 API 실패:', error);
    console.groupEnd();
    throw error;
  }
}

/**
 * 통합 튜터 API 호출 함수 - 단계별 자동 라우팅
 *
 * ⚠️ 현재는 Mock 데이터를 우선 사용합니다.
 * 백엔드 API가 안정화되면 API_FIRST 모드로 변경하세요.
 */
export async function callTutorAPI(
  step: TutorStep,
  userMessage: string,
  sessionData: {
    learnerID: string;
    sessionID: string;
    testID: string;
    grade: string;
    gender: string;
    assessmentItemID?: string | undefined;
    conversationHistory?: ConversationMessage[] | undefined;
  }
): Promise<TutorAPIResponse> {
  console.group(`🤖 통합 튜터 API 호출 - Step ${step}`);

  // 🎯 우선순위 1: Mock 데이터 사용 (폴백 응답 즉시 반환)
  console.log('📦 Mock 데이터 우선 모드: 로컬 폴백 응답을 사용합니다.');
  const fallbackResponse = generateFallbackResponse(step, userMessage);

  // 백그라운드에서 API 호출 시도 (선택사항 - 로깅용)
  // 실제 데이터는 반환하지 않고 API 상태만 확인
  callTutorAPIInBackground(step, userMessage, sessionData)
    .then((result) => {
      console.log(`✅ 백엔드 API 정상 작동 확인 (Step ${step}):`, result.message);
    })
    .catch((error) => {
      console.warn(`⚠️ 백엔드 API 비활성화 상태 (Step ${step}):`, error.message);
    });

  console.groupEnd();

  // Mock 데이터 즉시 반환
  return fallbackResponse;
}

/**
 * 백그라운드 API 호출 (상태 확인용)
 * @private
 */
async function callTutorAPIInBackground(
  step: TutorStep,
  userMessage: string,
  sessionData: {
    learnerID: string;
    sessionID: string;
    testID: string;
    grade: string;
    gender: string;
    assessmentItemID?: string | undefined;
    conversationHistory?: ConversationMessage[] | undefined;
  }
): Promise<TutorAPIResponse> {
  let result: TutorAPIResponse;

  switch (step) {
    case TUTOR_CONFIG.STEPS.DIAGNOSIS_SUMMARY:
      // Step 1: 진단 요약
      const diagnosisRequest: DiagnosisSummaryRequest = {
        learnerID: sessionData.learnerID,
        sessionID: sessionData.sessionID,
        testID: sessionData.testID,
        grade: sessionData.grade,
        gender: sessionData.gender,
      };
      result = await callDiagnosisSummaryAPI(diagnosisRequest);
      break;

    case TUTOR_CONFIG.STEPS.ITEM_FEEDBACK:
      // Step 2: 개별 문항 피드백
      if (!sessionData.assessmentItemID) {
        throw new Error('Step 2에는 assessmentItemID가 필요합니다.');
      }
      const itemRequest: ItemFeedbackRequest = {
        learnerID: sessionData.learnerID,
        sessionID: sessionData.sessionID,
        testID: sessionData.testID,
        assessmentItemID: sessionData.assessmentItemID,
        user_message: userMessage,
        conversation_history: sessionData.conversationHistory || undefined,
      };
      result = await callItemFeedbackAPI(itemRequest) as TutorAPIResponse;
      break;

    case TUTOR_CONFIG.STEPS.HINT_PROVISION:
      // Step 3: 힌트 제공
      if (!sessionData.assessmentItemID) {
        throw new Error('Step 3에는 assessmentItemID가 필요합니다.');
      }
      const hintRequest: HintProvisionRequest = {
        learnerID: sessionData.learnerID,
        sessionID: sessionData.sessionID,
        testID: sessionData.testID,
        assessmentItemID: sessionData.assessmentItemID,
        user_message: userMessage,
        conversation_history: sessionData.conversationHistory,
      };
      result = await callHintProvisionAPI(hintRequest);
      break;

    default:
      throw new Error(`지원하지 않는 단계입니다: ${step}`);
  }

  return result;
}

/**
 * API 우선 모드로 튜터 API 호출 (백엔드 안정화 후 사용)
 * @deprecated 현재는 사용하지 않음 - callTutorAPI가 mock 우선
 */
export async function callTutorAPIFromBackend(
  step: TutorStep,
  userMessage: string,
  sessionData: {
    learnerID: string;
    sessionID: string;
    testID: string;
    grade: string;
    gender: string;
    assessmentItemID?: string | undefined;
    conversationHistory?: ConversationMessage[] | undefined;
  }
): Promise<TutorAPIResponse> {
  console.group(`🤖 통합 튜터 API 호출 - Step ${step}`);

  try {
    let result: TutorAPIResponse;

    switch (step) {
      case TUTOR_CONFIG.STEPS.DIAGNOSIS_SUMMARY:
        // Step 1: 진단 요약
        const diagnosisRequest: DiagnosisSummaryRequest = {
          learnerID: sessionData.learnerID,
          sessionID: sessionData.sessionID,
          testID: sessionData.testID,
          grade: sessionData.grade,
          gender: sessionData.gender,
        };
        result = await callDiagnosisSummaryAPI(diagnosisRequest);
        break;

      case TUTOR_CONFIG.STEPS.ITEM_FEEDBACK:
        // Step 2: 개별 문항 피드백
        if (!sessionData.assessmentItemID) {
          throw new Error('Step 2에는 assessmentItemID가 필요합니다.');
        }
        const itemRequest: ItemFeedbackRequest = {
          learnerID: sessionData.learnerID,
          sessionID: sessionData.sessionID,
          testID: sessionData.testID,
          assessmentItemID: sessionData.assessmentItemID,
          user_message: userMessage,
          conversation_history: sessionData.conversationHistory || undefined,
        };
        result = await callItemFeedbackAPI(itemRequest) as TutorAPIResponse;
        break;

      case TUTOR_CONFIG.STEPS.HINT_PROVISION:
        // Step 3: 힌트 제공
        if (!sessionData.assessmentItemID) {
          throw new Error('Step 3에는 assessmentItemID가 필요합니다.');
        }
        const hintRequest: HintProvisionRequest = {
          learnerID: sessionData.learnerID,
          sessionID: sessionData.sessionID,
          testID: sessionData.testID,
          assessmentItemID: sessionData.assessmentItemID,
          user_message: userMessage,
          conversation_history: sessionData.conversationHistory,
        };
        result = await callHintProvisionAPI(hintRequest);
        break;

      default:
        throw new Error(`지원하지 않는 단계입니다: ${step}`);
    }

    console.log(`✅ Step ${step} 완료:`, result);
    console.groupEnd();

    return result;
  } catch (error) {
    console.error(`❌ Step ${step} 실패:`, error);
    console.groupEnd();
    throw error;
  }
}

/**
 * 폴백 응답 생성 (API 실패 시)
 */
export function generateFallbackResponse(step: TutorStep, userMessage: string): TutorAPIResponse {
  const fallbackMessages = {
    [TUTOR_CONFIG.STEPS.DIAGNOSIS_SUMMARY]: '죄송합니다. 현재 진단 요약을 생성할 수 없습니다. 잠시 후 다시 시도해주세요.',
    [TUTOR_CONFIG.STEPS.ITEM_FEEDBACK]: '죄송합니다. 문항에 대한 피드백을 제공할 수 없습니다. 다른 질문을 해보시거나 잠시 후 다시 시도해주세요.',
    [TUTOR_CONFIG.STEPS.HINT_PROVISION]: '죄송합니다. 힌트를 제공할 수 없습니다. 구체적인 질문을 해주시거나 잠시 후 다시 시도해주세요.',
  };

  return {
    success: false,
    message: fallbackMessages[step],
    feedback: fallbackMessages[step],
    quick_replies: [
      { text: '다시 시도', action: 'retry' },
      { text: '다른 질문하기', action: 'new_question' },
    ],
  };
}
