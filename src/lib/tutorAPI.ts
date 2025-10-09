// ⚠️ DEPRECATED: 이 파일은 하위 호환성을 위해 유지됩니다.
// 새 코드는 @/lib/api/tutor-api를 사용하세요.

import type {
  DiagnosisSummaryRequest,
  DiagnosisSummaryResponse,
  ItemFeedbackRequest,
  ItemFeedbackResponse,
  HintProvisionRequest,
  HintProvisionResponse,
  TutorAPIResponse,
  ConversationMessage
} from '@/types/tutor.types';

// 새로운 API 클라이언트로 re-export
export {
  generateLearnerID,
  generateSessionID,
  callDiagnosisSummaryAPI,
  callItemFeedbackAPI,
  callHintProvisionAPI,
  callTutorAPI,
  generateFallbackResponse
} from '@/lib/api/tutor-api';

// ⚠️ DEPRECATED: 아래 코드는 더 이상 사용되지 않습니다.
// @/lib/api/tutor-api를 직접 사용하세요.

// API 기본 설정 (deprecated)
const _TUTOR_API_CONFIG = {
  BASE_URL: 'https://1dt-final-llm.azurewebsites.net/api',
  ENDPOINTS: {
    DIAGNOSIS_SUMMARY: '/tutor_diagnosis_summary',
    ITEM_FEEDBACK: '/tutor_item_feedback',
    HINT_PROVISION: '/tutor_hint_provision'
  },
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000 // ms
};

/**
 * @deprecated Use generateLearnerID from @/lib/api/tutor-api
 */
function _generateLearnerID(grade: number): string {
  const gradeMap: Record<number, string> = {
    1: 'A070000014', // 중1 = 7학년
    2: 'A080000014', // 중2 = 8학년
    3: 'A090000014'  // 중3 = 9학년
  };
  return gradeMap[grade] || 'A080000014';
}

/**
 * @deprecated Use generateSessionID from @/lib/api/tutor-api
 */
function _generateSessionID(learnerID: string, gender: string = 'M'): string {
  const now = new Date();
  const dateString = now.toISOString().slice(0, 10).replace(/-/g, ''); // YYYYMMDD
  return `rt-${dateString}:first6:${learnerID}:${gender}`;
}

/**
 * @deprecated Internal function - do not use
 */
async function _fetchWithRetry(
  url: string,
  options: RequestInit,
  retries: number = _TUTOR_API_CONFIG.RETRY_ATTEMPTS
): Promise<Response> {
  let lastError: Error;

  for (let i = 0; i <= retries; i++) {
    try {
      console.log(`🔄 API 호출 시도 ${i + 1}/${retries + 1}: ${url}`);

      const response = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
      });

      if (response.ok) {
        console.log(`✅ API 호출 성공: ${url}`);
        return response;
      }

      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    } catch (error) {
      lastError = error as Error;
      console.warn(`❌ API 호출 실패 (시도 ${i + 1}):`, error);

      if (i < retries) {
        const delay = _TUTOR_API_CONFIG.RETRY_DELAY * Math.pow(2, i); // 지수적 백오프
        console.log(`⏳ ${delay}ms 후 재시도...`);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }

  throw lastError!;
}

/**
 * @deprecated Use callDiagnosisSummaryAPI from @/lib/api/tutor-api
 */
async function _callDiagnosisSummaryAPI(
  request: DiagnosisSummaryRequest
): Promise<DiagnosisSummaryResponse> {
  const url = `${_TUTOR_API_CONFIG.BASE_URL}${_TUTOR_API_CONFIG.ENDPOINTS.DIAGNOSIS_SUMMARY}`;

  console.group('📊 Step 1: 진단 요약 API 호출');
  console.log('🎯 Request:', request);

  try {
    const response = await _fetchWithRetry(url, {
      method: 'POST',
      body: JSON.stringify(request),
    });

    const result: DiagnosisSummaryResponse = await response.json();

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
 * @deprecated Use callItemFeedbackAPI from @/lib/api/tutor-api
 */
async function _callItemFeedbackAPI(
  request: ItemFeedbackRequest
): Promise<ItemFeedbackResponse> {
  const url = `${_TUTOR_API_CONFIG.BASE_URL}${_TUTOR_API_CONFIG.ENDPOINTS.ITEM_FEEDBACK}`;

  console.group('📝 Step 2: 개별 문항 피드백 API 호출');
  console.log('🎯 Request:', request);

  try {
    const response = await _fetchWithRetry(url, {
      method: 'POST',
      body: JSON.stringify(request),
    });

    const result: ItemFeedbackResponse = await response.json();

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
 * @deprecated Use callHintProvisionAPI from @/lib/api/tutor-api
 */
async function _callHintProvisionAPI(
  request: HintProvisionRequest
): Promise<HintProvisionResponse> {
  const url = `${_TUTOR_API_CONFIG.BASE_URL}${_TUTOR_API_CONFIG.ENDPOINTS.HINT_PROVISION}`;

  console.group('💡 Step 3: 힌트 제공 API 호출');
  console.log('🎯 Request:', request);

  try {
    const response = await _fetchWithRetry(url, {
      method: 'POST',
      body: JSON.stringify(request),
    });

    const result: HintProvisionResponse = await response.json();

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
 * @deprecated Use callTutorAPI from @/lib/api/tutor-api
 */
async function _callTutorAPI(
  step: 1 | 2 | 3,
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
      case 1:
        // Step 1: 진단 요약
        const diagnosisRequest: DiagnosisSummaryRequest = {
          learnerID: sessionData.learnerID,
          sessionID: sessionData.sessionID,
          testID: sessionData.testID,
          grade: sessionData.grade,
          gender: sessionData.gender
        };
        result = await _callDiagnosisSummaryAPI(diagnosisRequest);
        break;

      case 2:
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
          conversation_history: sessionData.conversationHistory || undefined
        };
        result = await _callItemFeedbackAPI(itemRequest) as TutorAPIResponse;
        break;

      case 3:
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
          conversation_history: sessionData.conversationHistory
        };
        result = await _callHintProvisionAPI(hintRequest);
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
 * @deprecated Use generateFallbackResponse from @/lib/api/tutor-api
 */
function _generateFallbackResponse(step: 1 | 2 | 3, userMessage: string): TutorAPIResponse {
  const fallbackMessages = {
    1: '죄송합니다. 현재 진단 요약을 생성할 수 없습니다. 잠시 후 다시 시도해주세요.',
    2: '죄송합니다. 문항에 대한 피드백을 제공할 수 없습니다. 다른 질문을 해보시거나 잠시 후 다시 시도해주세요.',
    3: '죄송합니다. 힌트를 제공할 수 없습니다. 구체적인 질문을 해주시거나 잠시 후 다시 시도해주세요.'
  };

  return {
    success: false,
    message: fallbackMessages[step],
    feedback: fallbackMessages[step],
    quick_replies: [
      { text: '다시 시도', action: 'retry' },
      { text: '다른 질문하기', action: 'new_question' }
    ]
  };
}