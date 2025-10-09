// AI 튜터 API 연동
// 참고: tutor.md

interface ConversationHistory {
  role: 'user' | 'assistant';
  content: string;
}

interface TutorResponse {
  feedback: string;
  generated_question_data?: {
    new_question_text: string;
    correct_answer: string;
    explanation: string;
  };
}

// API 기본 URL (환경변수 또는 기본값)
const API_BASE_URL = process.env.NEXT_PUBLIC_CHAT_API_URL
  ? `${process.env.NEXT_PUBLIC_CHAT_API_URL}/api/tutor_api`
  : 'https://1dt-final-llm.azurewebsites.net/api/tutor_api';

// API URL 디버깅
console.log('🌐 AI Tutor API URL:', API_BASE_URL);
console.log('🔧 Environment:', process.env.NEXT_PUBLIC_CHAT_API_URL);

/**
 * 1단계: 진단테스트 분석 및 피드백
 */
export async function getSessionSummary(
  learnerID: string,
  sessionId: string
): Promise<TutorResponse> {
  try {
    const requestBody = {
      request_type: "session_summary",
      learnerID,
      session_id: sessionId
    };

    console.log('🔄 Session Summary API 요청:', {
      url: API_BASE_URL,
      body: requestBody
    });

    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(requestBody)
    });

    console.log('📡 Session Summary API 응답 상태:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ Session Summary API 오류 - Status:', response.status);
      console.error('❌ Session Summary API 오류 - StatusText:', response.statusText);
      console.error('❌ Session Summary API 오류 - Body:', errorText);
      throw new Error(`Session summary failed: ${response.status} - ${response.statusText}`);
    }

    const result = await response.json();
    console.log('✅ Session Summary API 성공:', result);
    return result;
  } catch (error) {
    console.error('💥 Session summary API error:', error);

    // 네트워크 오류 구분
    if (error instanceof TypeError && error.message === 'Failed to fetch') {
      console.error('🌐 네트워크 연결 오류 - AI 튜터 서버에 연결할 수 없습니다.');
      return {
        feedback: "안녕하세요! 저는 여러분의 수학 학습을 도와드리는 AI 튜터입니다. 😊\n\n현재 AI 튜터 서버에 연결할 수 없어서 진단 테스트 결과를 불러올 수 없습니다.\n\n그래도 수학 질문이 있으시면 언제든 물어보세요! 최선을 다해 도와드리겠습니다. 📚✨"
      };
    }

    // 일반 폴백 응답
    return {
      feedback: "안녕하세요! 저는 여러분의 수학 학습을 도와드리는 AI 튜터입니다. 😊\n\n진단 테스트 결과를 분석하고 있습니다. 어떤 문제에 대해 도움이 필요하신가요?"
    };
  }
}

/**
 * 2단계: 약점 개념의 유사문항 생성
 */
export async function generateSimilarQuestion(
  learnerID: string,
  sessionId: string,
  userMessage: string,
  conversationHistory: ConversationHistory[]
): Promise<TutorResponse> {
  try {
    const requestBody = {
      request_type: "item_feedback",
      learnerID,
      session_id: sessionId,
      message: userMessage,
      conversation_history: conversationHistory
    };

    console.log('🔄 AI Tutor API 요청:', {
      url: API_BASE_URL,
      body: requestBody
    });

    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(requestBody)
    });

    console.log('📡 AI Tutor API 응답 상태:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ AI Tutor API 오류 - Status:', response.status);
      console.error('❌ AI Tutor API 오류 - StatusText:', response.statusText);
      console.error('❌ AI Tutor API 오류 - Body:', errorText);
      throw new Error(`Item feedback failed: ${response.status} - ${response.statusText}`);
    }

    const result = await response.json();
    console.log('✅ AI Tutor API 성공:', result);
    return result;
  } catch (error) {
    console.error('💥 Item feedback API error:', error);

    // 네트워크 오류 구분
    if (error instanceof TypeError && error.message === 'Failed to fetch') {
      console.error('🌐 네트워크 연결 오류 - AI 튜터 서버에 연결할 수 없습니다.');
      return {
        feedback: "현재 AI 튜터 서버에 연결할 수 없습니다. 네트워크 상태를 확인해주세요.\n\n오프라인에서도 수학 질문에 대해 기본적인 도움을 드릴 수 있습니다! 어떤 개념에 대해 궁금하신가요? 📚"
      };
    }

    // 일반 폴백 응답
    return {
      feedback: "죄송합니다. 현재 AI 튜터 서버에 연결할 수 없습니다. 잠시 후 다시 시도해주세요.\n\n그동안 다른 수학 질문이 있으시면 언제든 말씀해 주세요! 📚"
    };
  }
}

/**
 * 3단계: 소크라틱 방식 힌트 제공
 */
export async function getHint(
  generatedQuestionData: any,
  userMessage: string,
  conversationHistory: ConversationHistory[]
): Promise<TutorResponse> {
  try {
    const requestBody = {
      request_type: "generated_item",
      generated_question_data: generatedQuestionData,
      message: userMessage,
      conversation_history: conversationHistory
    };

    console.log('🔄 Hint API 요청 URL:', API_BASE_URL);
    console.log('🔄 Hint API 요청 Body:', JSON.stringify(requestBody, null, 2));

    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(requestBody)
    });

    console.log('📡 Hint API 응답 상태:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ Hint API 오류 - Status:', response.status);
      console.error('❌ Hint API 오류 - StatusText:', response.statusText);
      console.error('❌ Hint API 오류 - Body:', errorText);
      console.error('❌ Hint API 오류 - Headers:', Object.fromEntries(response.headers.entries()));
      throw new Error(`Generated item failed: ${response.status} - ${response.statusText}`);
    }

    const result = await response.json();
    console.log('✅ Hint API 성공:', result);
    return result;
  } catch (error) {
    console.error('💥 Generated item API error:', error);

    // 네트워크 오류 구분
    if (error instanceof TypeError && error.message === 'Failed to fetch') {
      console.error('🌐 네트워크 연결 오류 - AI 튜터 서버에 연결할 수 없습니다.');
      return {
        feedback: "💡 **오프라인 힌트**\n\n현재 서버에 연결할 수 없지만, 기본적인 힌트를 드릴게요:\n\n1. **문제 이해**: 무엇을 구하는 문제인지 파악하세요\n2. **조건 정리**: 주어진 정보들을 정리해보세요\n3. **공식 선택**: 어떤 공식이나 개념을 사용할지 생각해보세요\n4. **단계적 계산**: 차근차근 계산해보세요\n\n더 구체적인 도움이 필요하면 어떤 부분이 어려운지 말씀해주세요! 🤔"
      };
    }

    // 일반 폴백 응답
    return {
      feedback: "💡 힌트를 드리자면...\n\n문제를 해결하기 위해 단계별로 접근해보세요:\n1. 주어진 조건을 정리해보세요\n2. 어떤 공식이나 개념을 사용할지 생각해보세요\n3. 차근차근 계산해보세요\n\n함께 풀어보겠습니다! 🤔"
    };
  }
}

/**
 * 학년별 고정 learnerID와 session_id 가져오기
 */
function getGradeBasedIds() {
  const currentGrade = localStorage.getItem('currentGrade') || '8'; // 기본값: 중2

  switch (currentGrade) {
    case '9': // 중3
      return {
        learnerID: 'A090000049',
        sessionId: 'rt-20250918:first6:A090000049:0'
      };
    case '8': // 중2
      return {
        learnerID: 'A080000014',
        sessionId: 'rt-20250928:first6:A080000014:0'
      };
    case '7': // 중1
      return {
        learnerID: 'A070000533',
        sessionId: 'rt-20250918:first6:A070000533:0'
      };
    default:
      // 기본값: 중2
      return {
        learnerID: 'A080000014',
        sessionId: 'rt-20250928:first6:A080000014:0'
      };
  }
}

/**
 * 일반 채팅 API (간단한 질문-답변)
 */
export async function sendChatMessage(
  message: string,
  conversationHistory: ConversationHistory[]
): Promise<TutorResponse> {
  try {
    // 학년별 고정 ID 가져오기
    const { learnerID, sessionId } = getGradeBasedIds();

    // 답변 확인 메시지인지 체크
    const isAnswerCheck = message.includes('정답이') ||
                         message.includes('답은') ||
                         message.includes('맞나') ||
                         message.includes('인가요');

    if (isAnswerCheck) {
      console.log('🎯 답변 확인 요청 - 일반 응답으로 처리');
      // 답변 확인은 단순한 피드백으로 처리
      return {
        feedback: `좋은 시도입니다! 🤔\n\n정답을 확인하는 것보다는 문제를 단계별로 풀어보면서 이해하는 것이 더 도움이 될 것 같아요.\n\n어떤 부분이 어려우신가요? 함께 차근차근 풀어보겠습니다! 💪`
      };
    }

    // 일반 메시지는 유사문항 생성 API로 처리
    return await generateSimilarQuestion(learnerID, sessionId, message, conversationHistory);
  } catch (error) {
    console.error('Chat message API error:', error);
    // 폴백 응답
    return {
      feedback: "안녕하세요! 수학 문제에 대해 궁금한 것이 있으시면 언제든 물어보세요. 함께 단계별로 해결해보겠습니다."
    };
  }
}

/**
 * API 연결 상태 확인
 */
export async function checkTutorApiHealth(): Promise<boolean> {
  try {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        request_type: "session_summary",
        learnerID: "test",
        session_id: "test"
      })
    });

    return response.status < 500; // 500 이상이 아니면 서버는 살아있음
  } catch (error) {
    console.error('Tutor API health check failed:', error);
    return false;
  }
}