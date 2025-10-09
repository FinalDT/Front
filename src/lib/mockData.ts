import { Grade, QuizQuestion } from '@/types/quiz.types';

// Re-export types for convenience
export type { Grade, QuizQuestion };

// Quiz result interface
export interface QuizResult {
  totalQuestions: number;
  correctAnswers: number;
  accuracy: number;
  estimatedLevel: string;
  conceptScores: Array<{
    concept: string;
    score: number;
    maxScore: number;
  }>;
  weakAreas: string[];
  recommendations: string[];
}

// Mock quiz questions by grade
export const mockQuizQuestions: Record<Grade, QuizQuestion[]> = {
  '중1': [
    {
      id: '1-1',
      question: '다음 중 정수가 아닌 것은?',
      options: ['-3', '0', '1/2', '5'],
      correctAnswer: 2,
      concept: '정수와 유리수',
      difficulty: 'easy',
      type: '객관식'
    },
    {
      id: '1-2',
      question: '(-2) × 3 + 4의 값은?',
      options: ['-2', '-1', '2', '10'],
      correctAnswer: 0,
      concept: '정수의 사칙연산',
      difficulty: 'easy'
    },
    {
      id: '1-3',
      question: '2x + 5 = 11일 때, x의 값은?',
      options: ['2', '3', '8', '16'],
      correctAnswer: 1,
      concept: '일차방정식',
      difficulty: 'medium'
    },
    {
      id: '1-4',
      question: '직선 y = 2x + 1의 기울기는?',
      options: ['1', '2', '-1', '1/2'],
      correctAnswer: 1,
      concept: '일차함수',
      difficulty: 'medium'
    },
    {
      id: '1-5',
      question: '삼각형의 내각의 합은?',
      options: ['90°', '180°', '270°', '360°'],
      correctAnswer: 1,
      concept: '평면도형',
      difficulty: 'easy'
    },
    {
      id: '1-6',
      question: '아래 도형의 넓이는?',
      options: ['12cm²', '16cm²', '20cm²', '24cm²'],
      correctAnswer: 1,
      concept: '평면도형',
      difficulty: 'easy',
      imageSvg: `<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="20" width="80" height="60" fill="#FFB3F0" stroke="#000" stroke-width="2"/>
        <text x="60" y="55" text-anchor="middle" font-family="Arial" font-size="12" font-weight="bold">4cm</text>
        <text x="10" y="55" text-anchor="middle" font-family="Arial" font-size="12" font-weight="bold" transform="rotate(-90 10 55)">4cm</text>
        <line x1="20" y1="15" x2="100" y2="15" stroke="#000" stroke-width="1" marker-end="url(#arrow)"/>
        <line x1="15" y1="20" x2="15" y2="80" stroke="#000" stroke-width="1" marker-end="url(#arrow)"/>
        <defs>
          <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
            <polygon points="0 0, 10 3, 0 6" fill="#000"/>
          </marker>
        </defs>
      </svg>`,
      imageAlt: "가로 4cm, 세로 4cm인 정사각형"
    }
  ],
  '중2': [
    {
      id: '2-1',
      question: '다음 중 무리수는?',
      options: ['1/3', '0.333...', '√2', '22/7'],
      correctAnswer: 2,
      concept: '유리수와 무리수',
      difficulty: 'medium'
    },
    {
      id: '2-2',
      question: '(x + 2)(x - 3)을 전개하면?',
      options: ['x² - x - 6', 'x² + x - 6', 'x² - x + 6', 'x² + x + 6'],
      correctAnswer: 0,
      concept: '식의 계산',
      difficulty: 'medium'
    },
    {
      id: '2-3',
      question: 'x² - 5x + 6 = 0의 해는?',
      options: ['x = 1, 6', 'x = 2, 3', 'x = -2, -3', 'x = -1, -6'],
      correctAnswer: 1,
      concept: '이차방정식',
      difficulty: 'hard'
    },
    {
      id: '2-4',
      question: '일차함수 y = -2x + 3에서 x가 1만큼 증가할 때 y의 변화량은?',
      options: ['-2', '-1', '1', '2'],
      correctAnswer: 0,
      concept: '일차함수',
      difficulty: 'medium'
    },
    {
      id: '2-5',
      question: '평행사변형의 대각선이 교차하는 점은 각 대각선을 몇 대 몇으로 나누는가?',
      options: ['1:1', '1:2', '2:1', '1:3'],
      correctAnswer: 0,
      concept: '사각형의 성질',
      difficulty: 'medium'
    },
    {
      id: '2-6',
      question: '다음 그래프의 일차함수 식은?',
      options: ['y = 2x + 1', 'y = -2x + 1', 'y = x + 2', 'y = -x + 2'],
      correctAnswer: 0,
      concept: '일차함수',
      difficulty: 'medium',
      imageSvg: `<svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#000"/>
          </marker>
        </defs>
        <!-- 좌표축 -->
        <line x1="20" y1="140" x2="220" y2="140" stroke="#000" stroke-width="2" marker-end="url(#arrowhead)"/>
        <line x1="120" y1="20" x2="120" y2="160" stroke="#000" stroke-width="2" marker-end="url(#arrowhead)"/>
        <!-- 그리드 -->
        <g stroke="#ddd" stroke-width="1">
          <line x1="70" y1="25" x2="70" y2="155"/>
          <line x1="170" y1="25" x2="170" y2="155"/>
          <line x1="25" y1="90" x2="215" y2="90"/>
          <line x1="25" y1="40" x2="215" y2="40"/>
        </g>
        <!-- 일차함수 선 y = 2x + 1 -->
        <line x1="45" y1="115" x2="195" y2="15" stroke="#FF90E8" stroke-width="3"/>
        <!-- 점 표시 -->
        <circle cx="70" cy="90" r="3" fill="#FF90E8"/>
        <circle cx="170" cy="40" r="3" fill="#FF90E8"/>
        <!-- 좌표 라벨 -->
        <text x="225" y="145" font-family="Arial" font-size="12" font-weight="bold">x</text>
        <text x="125" y="15" font-family="Arial" font-size="12" font-weight="bold">y</text>
        <text x="115" y="155" font-family="Arial" font-size="10">O</text>
      </svg>`,
      imageAlt: "좌표평면 위의 일차함수 그래프"
    }
  ],
  '중3': [
    {
      id: '3-1',
      question: '√18을 간단히 하면?',
      options: ['3√2', '2√3', '6√2', '9√2'],
      correctAnswer: 0,
      concept: '제곱근',
      difficulty: 'medium'
    },
    {
      id: '3-2',
      question: 'x² - 4x + 3을 인수분해하면?',
      options: ['(x-1)(x-3)', '(x+1)(x+3)', '(x-1)(x+3)', '(x+1)(x-3)'],
      correctAnswer: 0,
      concept: '인수분해',
      difficulty: 'medium'
    },
    {
      id: '3-3',
      question: '이차함수 y = x² - 2x + 1의 꼭짓점 좌표는?',
      options: ['(1, 0)', '(-1, 0)', '(1, -1)', '(-1, 4)'],
      correctAnswer: 0,
      concept: '이차함수',
      difficulty: 'hard'
    },
    {
      id: '3-4',
      question: '원의 둘레가 6π일 때, 이 원의 넓이는?',
      options: ['9π', '12π', '18π', '36π'],
      correctAnswer: 0,
      concept: '원의 성질',
      difficulty: 'medium'
    },
    {
      id: '3-5',
      question: '삼각형 ABC에서 ∠C = 90°, AB = 5, BC = 3일 때, sin A의 값은?',
      options: ['3/5', '4/5', '3/4', '4/3'],
      correctAnswer: 0,
      concept: '삼각비',
      difficulty: 'hard'
    },
    {
      id: '3-6',
      question: '포물선 y = x² - 4x + 3과 x축과의 교점의 개수는?',
      options: ['0개', '1개', '2개', '3개'],
      correctAnswer: 2,
      concept: '이차함수와 x축의 교점',
      difficulty: 'hard'
    }
  ]
};

// Mock quiz results generator
export function generateMockResult(answers: number[], grade: Grade): QuizResult {
  const questions = mockQuizQuestions[grade];
  
  if (!questions) {
    throw new Error(`No questions found for grade: ${grade}`);
  }
  
  const correctAnswers = answers.filter((answer, index) => {
    const question = questions[index];
    return question && answer === question.correctAnswer;
  }).length;

  const accuracy = (correctAnswers / questions.length) * 100;

  // Concept-based scoring
  const conceptScores = [
    { concept: '수와 연산', score: Math.floor(Math.random() * 3) + 1, maxScore: 3 },
    { concept: '식과 계산', score: Math.floor(Math.random() * 2) + 1, maxScore: 2 },
    { concept: '함수', score: Math.floor(Math.random() * 2) + 1, maxScore: 2 },
    { concept: '기하', score: Math.floor(Math.random() * 2) + 1, maxScore: 2 }
  ];

  // Estimated level based on accuracy
  let estimatedLevel = 'C';
  if (accuracy >= 80) estimatedLevel = 'A';
  else if (accuracy >= 60) estimatedLevel = 'B';

  // Weak areas (concepts with low scores)
  const weakAreas = conceptScores
    .filter(cs => cs.score / cs.maxScore < 0.6)
    .map(cs => cs.concept);

  const recommendations = [
    '기본 개념 복습을 권장합니다.',
    '문제 유형별 연습이 필요합니다.',
    '심화 문제에 도전해보세요.'
  ];

  return {
    totalQuestions: questions.length,
    correctAnswers,
    accuracy: Math.round(accuracy),
    estimatedLevel,
    conceptScores,
    weakAreas,
    recommendations
  };
}

// Guest session data
export interface GuestSession {
  id: string;
  grade: Grade;
  gradeNumber: number;
  semester: 1 | 2;
  startedAt: Date;
  answers?: number[];
  completed: boolean;
  questionTimes?: number[];
}

// Personal context mock data
export interface PersonalContext {
  recentQuestions: Array<{
    id: string;
    question: string;
    concept: string;
    isCorrect: boolean;
    timestamp: Date;
  }>;
}

export const mockPersonalContext: PersonalContext = {
  recentQuestions: [
    {
      id: 'ctx-1',
      question: '이차방정식 x² - 5x + 6 = 0의 해는?',
      concept: '이차방정식',
      isCorrect: true,
      timestamp: new Date('2024-01-15T10:30:00')
    },
    {
      id: 'ctx-2',
      question: '일차함수 y = 2x + 1의 기울기는?',
      concept: '일차함수',
      isCorrect: false,
      timestamp: new Date('2024-01-15T10:25:00')
    },
    {
      id: 'ctx-3',
      question: '삼각형의 내각의 합은?',
      concept: '평면도형',
      isCorrect: true,
      timestamp: new Date('2024-01-15T10:20:00')
    },
    {
      id: 'ctx-4',
      question: '√18을 간단히 하면?',
      concept: '제곱근',
      isCorrect: false,
      timestamp: new Date('2024-01-15T10:15:00')
    },
    {
      id: 'ctx-5',
      question: '(x + 2)(x - 3)을 전개하면?',
      concept: '식의 계산',
      isCorrect: true,
      timestamp: new Date('2024-01-15T10:10:00')
    },
    {
      id: 'ctx-6',
      question: '원의 둘레가 6π일 때, 이 원의 넓이는?',
      concept: '원의 성질',
      isCorrect: false,
      timestamp: new Date('2024-01-15T10:05:00')
    }
  ]
};

// Chat message interface
export interface ChatMessage {
  id: string;
  content: string;
  sender: 'user' | 'tutor';
  timestamp: Date;
  isTyping?: boolean | undefined;
  actions?: Array<{
    label: string;
    action: string;
  }> | undefined;
}

// Mock tutor responses
export const mockTutorResponses: Record<string, string[]> = {
  greeting: [
    "안녕하세요! 저는 여러분의 수학 학습을 도와드리는 AI 튜터입니다. 😊",
    "현재 컨텍스트를 보니 이차방정식과 함수 부분에서 어려움을 겪고 계시는군요.",
    "무엇을 도와드릴까요? 궁금한 개념이나 문제가 있으시면 언제든 말씀해주세요!"
  ],
  이차방정식: [
    "이차방정식은 ax² + bx + c = 0 형태의 방정식입니다.",
    "해를 구하는 방법에는 인수분해, 완전제곱식, 근의 공식이 있어요.",
    "예를 들어 x² - 5x + 6 = 0은 (x-2)(x-3) = 0으로 인수분해할 수 있습니다.",
    "따라서 x = 2 또는 x = 3이 해가 됩니다. 이해되셨나요?"
  ],
  함수: [
    "함수는 x값에 따라 y값이 하나로 정해지는 관계입니다.",
    "일차함수 y = ax + b에서 a는 기울기, b는 y절편을 나타냅니다.",
    "y = 2x + 1에서 기울기는 2, y절편은 1입니다.",
    "기울기가 양수면 증가함수, 음수면 감소함수가 됩니다."
  ],
  제곱근: [
    "제곱근을 간단히 하는 방법을 알려드릴게요!",
    "√18 = √(9×2) = √9 × √2 = 3√2입니다.",
    "완전제곱수를 찾아서 밖으로 빼내는 것이 핵심입니다.",
    "더 연습해보시겠어요?"
  ],
  default: [
    "흥미로운 질문이네요! 조금 더 자세히 설명해주시면 더 구체적으로 도와드릴 수 있습니다.",
    "수학은 단계별로 이해하는 것이 중요합니다. 어떤 부분이 가장 어려우신가요?",
    "천천히 함께 풀어보겠습니다. 먼저 기본 개념부터 확인해볼까요?"
  ]
};

// Generate mock tutor response
export function generateTutorResponse(userMessage: string): string[] {
  const message = userMessage.toLowerCase();

  if (message.includes('안녕') || message.includes('hello') || message.includes('hi')) {
    return mockTutorResponses.greeting || [];
  }

  if (message.includes('이차방정식') || message.includes('방정식')) {
    return mockTutorResponses.이차방정식 || [];
  }

  if (message.includes('함수') || message.includes('기울기')) {
    return mockTutorResponses.함수 || [];
  }

  if (message.includes('제곱근') || message.includes('√')) {
    return mockTutorResponses.제곱근 || [];
  }

  return mockTutorResponses.default || [];
}

// Mock recommended actions
export const mockRecommendedActions = [
  {
    title: "이차방정식 연습",
    description: "기본 인수분해 문제",
    action: "solve_quadratic"
  },
  {
    title: "함수 그래프 그리기",
    description: "일차함수 그래프 연습",
    action: "draw_function"
  },
  {
    title: "개념 정리하기",
    description: "취약 개념 복습",
    action: "review_concepts"
  },
  {
    title: "유사 문제 풀기",
    description: "틀린 문제와 비슷한 유형",
    action: "similar_problems"
  }
];

// ============================================
// 상세 학습 분석 및 대시보드 데이터
// ============================================

/**
 * 학생 프로필 데이터
 */
export interface StudentProfile {
  id: string;
  name: string;
  grade: Grade;
  gradeNumber: number;
  semester: 1 | 2;
  email: string;
  joinedAt: Date;
  avatar?: string;
  targetScore: number;
  studyGoal: string;
}

export const mockStudentProfile: StudentProfile = {
  id: 'student-001',
  name: '김민수',
  grade: '중2',
  gradeNumber: 2,
  semester: 1,
  email: 'minsoo.kim@student.example.com',
  joinedAt: new Date('2024-09-01'),
  targetScore: 90,
  studyGoal: '중학교 2학년 1학기 과정 완벽 마스터'
};

/**
 * 학습 통계 데이터
 */
export interface LearningStatistics {
  totalStudyTime: number; // 분 단위
  totalQuestions: number;
  correctAnswers: number;
  accuracy: number;
  currentStreak: number; // 연속 학습일
  maxStreak: number;
  conceptsMastered: number;
  totalConcepts: number;
  weeklyGoal: number; // 목표 정답률
  dailyStudyMinutes: number;
  lastStudyDate: Date;
}

export const mockLearningStatistics: LearningStatistics = {
  totalStudyTime: 380, // 6시간 20분
  totalQuestions: 156,
  correctAnswers: 118,
  accuracy: 76,
  currentStreak: 7,
  maxStreak: 12,
  conceptsMastered: 15,
  totalConcepts: 24,
  weeklyGoal: 85,
  dailyStudyMinutes: 45,
  lastStudyDate: new Date()
};

/**
 * 주간 학습 활동 데이터
 */
export interface WeeklyActivity {
  date: string; // YYYY-MM-DD
  questionsAnswered: number;
  correctAnswers: number;
  studyMinutes: number;
  conceptsStudied: string[];
}

export const mockWeeklyActivities: WeeklyActivity[] = [
  {
    date: '2025-01-13',
    questionsAnswered: 12,
    correctAnswers: 9,
    studyMinutes: 35,
    conceptsStudied: ['이차방정식', '인수분해']
  },
  {
    date: '2025-01-14',
    questionsAnswered: 18,
    correctAnswers: 14,
    studyMinutes: 52,
    conceptsStudied: ['일차함수', '좌표평면']
  },
  {
    date: '2025-01-15',
    questionsAnswered: 24,
    correctAnswers: 19,
    studyMinutes: 68,
    conceptsStudied: ['이차함수', '포물선']
  },
  {
    date: '2025-01-16',
    questionsAnswered: 15,
    correctAnswers: 11,
    studyMinutes: 42,
    conceptsStudied: ['확률', '경우의 수']
  },
  {
    date: '2025-01-17',
    questionsAnswered: 20,
    correctAnswers: 17,
    studyMinutes: 55,
    conceptsStudied: ['통계', '대푯값']
  },
  {
    date: '2025-01-18',
    questionsAnswered: 22,
    correctAnswers: 16,
    studyMinutes: 48,
    conceptsStudied: ['삼각비', '피타고라스']
  },
  {
    date: '2025-01-19',
    questionsAnswered: 19,
    correctAnswers: 15,
    studyMinutes: 51,
    conceptsStudied: ['도형의 성질', '원']
  }
];

/**
 * 개념별 숙련도 데이터
 */
export interface ConceptMastery {
  conceptName: string;
  category: string;
  totalQuestions: number;
  correctAnswers: number;
  accuracy: number;
  masteryLevel: 'beginner' | 'intermediate' | 'advanced' | 'master';
  lastStudiedAt: Date;
  weakPoints: string[];
  recommendedActions: string[];
}

export const mockConceptMasteryList: ConceptMastery[] = [
  {
    conceptName: '이차방정식',
    category: '대수',
    totalQuestions: 28,
    correctAnswers: 24,
    accuracy: 86,
    masteryLevel: 'advanced',
    lastStudiedAt: new Date('2025-01-19'),
    weakPoints: ['근의 공식 응용', '판별식 활용'],
    recommendedActions: ['심화 문제 풀이', '응용 문제 연습']
  },
  {
    conceptName: '일차함수',
    category: '함수',
    totalQuestions: 32,
    correctAnswers: 28,
    accuracy: 88,
    masteryLevel: 'advanced',
    lastStudiedAt: new Date('2025-01-18'),
    weakPoints: ['기울기와 절편 관계'],
    recommendedActions: ['그래프 그리기 연습']
  },
  {
    conceptName: '이차함수',
    category: '함수',
    totalQuestions: 24,
    correctAnswers: 16,
    accuracy: 67,
    masteryLevel: 'intermediate',
    lastStudiedAt: new Date('2025-01-17'),
    weakPoints: ['꼭짓점 구하기', '대칭축 이해', '평행이동'],
    recommendedActions: ['기본 개념 복습', '유형별 문제 풀이', '개념 정리 노트']
  },
  {
    conceptName: '확률',
    category: '확률과 통계',
    totalQuestions: 18,
    correctAnswers: 12,
    accuracy: 67,
    masteryLevel: 'intermediate',
    lastStudiedAt: new Date('2025-01-16'),
    weakPoints: ['조건부 확률', '독립사건'],
    recommendedActions: ['기본 개념 복습', '예제 문제 반복']
  },
  {
    conceptName: '삼각비',
    category: '도형과 측정',
    totalQuestions: 16,
    correctAnswers: 10,
    accuracy: 63,
    masteryLevel: 'intermediate',
    lastStudiedAt: new Date('2025-01-15'),
    weakPoints: ['sin, cos, tan 활용', '삼각비의 표'],
    recommendedActions: ['기초 개념 학습', '공식 암기', '연습 문제']
  },
  {
    conceptName: '피타고라스 정리',
    category: '도형과 측정',
    totalQuestions: 20,
    correctAnswers: 18,
    accuracy: 90,
    masteryLevel: 'master',
    lastStudiedAt: new Date('2025-01-14'),
    weakPoints: [],
    recommendedActions: ['심화 문제 도전']
  },
  {
    conceptName: '통계',
    category: '확률과 통계',
    totalQuestions: 14,
    correctAnswers: 11,
    accuracy: 79,
    masteryLevel: 'advanced',
    lastStudiedAt: new Date('2025-01-13'),
    weakPoints: ['산포도 개념'],
    recommendedActions: ['응용 문제 연습']
  },
  {
    conceptName: '원의 성질',
    category: '도형',
    totalQuestions: 12,
    correctAnswers: 7,
    accuracy: 58,
    masteryLevel: 'beginner',
    lastStudiedAt: new Date('2025-01-12'),
    weakPoints: ['원주각과 중심각', '접선의 성질', '현의 성질'],
    recommendedActions: ['기초부터 다시 학습', '개념 이해 집중', '기본 예제']
  }
];

/**
 * 학습 이력 데이터
 */
export interface StudyHistory {
  id: string;
  date: Date;
  type: 'quiz' | 'tutor' | 'review';
  title: string;
  description: string;
  duration: number; // 분
  questionsCount?: number;
  accuracy?: number;
  concepts: string[];
  completed: boolean;
}

export const mockStudyHistory: StudyHistory[] = [
  {
    id: 'study-019',
    date: new Date('2025-01-19T15:30:00'),
    type: 'quiz',
    title: '도형의 성질 평가',
    description: '원과 다각형의 성질 종합 문제',
    duration: 51,
    questionsCount: 19,
    accuracy: 79,
    concepts: ['도형의 성질', '원'],
    completed: true
  },
  {
    id: 'study-018',
    date: new Date('2025-01-18T16:15:00'),
    type: 'tutor',
    title: 'AI 튜터 학습',
    description: '삼각비 개념 질문 및 설명',
    duration: 28,
    concepts: ['삼각비', '피타고라스'],
    completed: true
  },
  {
    id: 'study-017',
    date: new Date('2025-01-18T14:20:00'),
    type: 'quiz',
    title: '삼각비와 피타고라스 정리',
    description: '직각삼각형 문제 풀이',
    duration: 48,
    questionsCount: 22,
    accuracy: 73,
    concepts: ['삼각비', '피타고라스'],
    completed: true
  },
  {
    id: 'study-016',
    date: new Date('2025-01-17T15:45:00'),
    type: 'quiz',
    title: '확률과 통계 종합',
    description: '대푯값과 확률 문제',
    duration: 55,
    questionsCount: 20,
    accuracy: 85,
    concepts: ['통계', '대푯값'],
    completed: true
  },
  {
    id: 'study-015',
    date: new Date('2025-01-16T14:00:00'),
    type: 'review',
    title: '확률 개념 복습',
    description: '틀린 문제 재학습',
    duration: 35,
    concepts: ['확률', '경우의 수'],
    completed: true
  },
  {
    id: 'study-014',
    date: new Date('2025-01-16T10:30:00'),
    type: 'quiz',
    title: '확률 기초 평가',
    description: '경우의 수와 확률 기본 문제',
    duration: 42,
    questionsCount: 15,
    accuracy: 67,
    concepts: ['확률', '경우의 수'],
    completed: true
  },
  {
    id: 'study-013',
    date: new Date('2025-01-15T16:20:00'),
    type: 'quiz',
    title: '이차함수 심화',
    description: '이차함수의 그래프와 응용',
    duration: 68,
    questionsCount: 24,
    accuracy: 79,
    concepts: ['이차함수', '포물선'],
    completed: true
  },
  {
    id: 'study-012',
    date: new Date('2025-01-14T15:10:00'),
    type: 'tutor',
    title: 'AI 튜터 학습',
    description: '이차함수 꼭짓점 개념 질문',
    duration: 22,
    concepts: ['이차함수'],
    completed: true
  }
];

/**
 * 성취도 뱃지 데이터
 */
export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'study' | 'accuracy' | 'streak' | 'mastery';
  earnedAt?: Date;
  progress?: number; // 0-100
  requirement: string;
  isEarned: boolean;
}

export const mockAchievements: Achievement[] = [
  {
    id: 'ach-001',
    title: '첫 걸음',
    description: '첫 퀴즈 완료',
    icon: '🎯',
    category: 'study',
    earnedAt: new Date('2024-09-05'),
    requirement: '퀴즈 1회 완료',
    isEarned: true
  },
  {
    id: 'ach-002',
    title: '일주일 챌린지',
    description: '7일 연속 학습',
    icon: '🔥',
    category: 'streak',
    earnedAt: new Date('2025-01-19'),
    requirement: '7일 연속 학습',
    isEarned: true
  },
  {
    id: 'ach-003',
    title: '정확도 마스터',
    description: '정답률 90% 이상 달성',
    icon: '🎯',
    category: 'accuracy',
    progress: 84,
    requirement: '정답률 90% 이상',
    isEarned: false
  },
  {
    id: 'ach-004',
    title: '백문제 달성',
    description: '총 100문제 풀이',
    icon: '💯',
    category: 'study',
    earnedAt: new Date('2025-01-15'),
    requirement: '100문제 풀이',
    isEarned: true
  },
  {
    id: 'ach-005',
    title: '개념 정복자',
    description: '10개 개념 마스터',
    icon: '📚',
    category: 'mastery',
    earnedAt: new Date('2025-01-12'),
    requirement: '10개 개념 마스터',
    isEarned: true
  },
  {
    id: 'ach-006',
    title: '한 달 챌린지',
    description: '30일 연속 학습',
    icon: '🏆',
    category: 'streak',
    progress: 23,
    requirement: '30일 연속 학습',
    isEarned: false
  },
  {
    id: 'ach-007',
    title: '완벽주의자',
    description: '5회 연속 100점',
    icon: '⭐',
    category: 'accuracy',
    progress: 40,
    requirement: '5회 연속 100점',
    isEarned: false
  },
  {
    id: 'ach-008',
    title: '마라톤 러너',
    description: '총 500문제 풀이',
    icon: '🏃',
    category: 'study',
    progress: 31,
    requirement: '500문제 풀이',
    isEarned: false
  }
];

/**
 * 추천 학습 경로
 */
export interface LearningPath {
  id: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedMinutes: number;
  concepts: string[];
  prerequisites: string[];
  progress: number; // 0-100
  isCompleted: boolean;
}

export const mockLearningPaths: LearningPath[] = [
  {
    id: 'path-001',
    title: '이차방정식 마스터',
    description: '이차방정식의 모든 것을 배우고 마스터하세요',
    difficulty: 'medium',
    estimatedMinutes: 180,
    concepts: ['이차방정식', '인수분해', '근의 공식', '판별식'],
    prerequisites: ['일차방정식', '다항식'],
    progress: 85,
    isCompleted: false
  },
  {
    id: 'path-002',
    title: '함수의 이해',
    description: '일차함수와 이차함수 완벽 정복',
    difficulty: 'medium',
    estimatedMinutes: 240,
    concepts: ['일차함수', '이차함수', '그래프', '좌표평면'],
    prerequisites: ['정수와 유리수', '식의 계산'],
    progress: 65,
    isCompleted: false
  },
  {
    id: 'path-003',
    title: '확률과 통계 기초',
    description: '확률과 통계의 기본 개념 학습',
    difficulty: 'easy',
    estimatedMinutes: 150,
    concepts: ['확률', '경우의 수', '통계', '대푯값'],
    prerequisites: [],
    progress: 100,
    isCompleted: true
  },
  {
    id: 'path-004',
    title: '도형의 성질',
    description: '삼각형, 사각형, 원의 성질 이해',
    difficulty: 'medium',
    estimatedMinutes: 200,
    concepts: ['삼각형', '사각형', '원', '피타고라스'],
    prerequisites: ['기본 도형'],
    progress: 42,
    isCompleted: false
  },
  {
    id: 'path-005',
    title: '삼각비 정복',
    description: '삼각비의 정의와 활용',
    difficulty: 'hard',
    estimatedMinutes: 220,
    concepts: ['삼각비', 'sin', 'cos', 'tan'],
    prerequisites: ['피타고라스 정리', '직각삼각형'],
    progress: 18,
    isCompleted: false
  }
];

/**
 * 최근 알림 데이터
 */
export interface Notification {
  id: string;
  type: 'achievement' | 'reminder' | 'suggestion' | 'update';
  title: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
  actionUrl?: string;
  icon: string;
}

export const mockNotifications: Notification[] = [
  {
    id: 'notif-001',
    type: 'achievement',
    title: '새로운 뱃지 획득!',
    message: '"일주일 챌린지" 뱃지를 획득했습니다. 7일 연속 학습을 달성했어요!',
    timestamp: new Date('2025-01-19T18:00:00'),
    isRead: false,
    icon: '🏆'
  },
  {
    id: 'notif-002',
    type: 'suggestion',
    title: '학습 추천',
    message: '이차함수 개념을 복습하면 정답률이 더 높아질 것 같아요.',
    timestamp: new Date('2025-01-19T10:00:00'),
    isRead: false,
    actionUrl: '/tutor?topic=이차함수',
    icon: '💡'
  },
  {
    id: 'notif-003',
    type: 'reminder',
    title: '오늘의 학습 목표',
    message: '오늘 45분 학습 목표까지 15분 남았어요!',
    timestamp: new Date('2025-01-19T16:30:00'),
    isRead: true,
    icon: '⏰'
  },
  {
    id: 'notif-004',
    type: 'update',
    title: '주간 리포트 준비 완료',
    message: '이번 주 학습 성과를 확인해보세요. 지난주보다 정답률이 8% 상승했어요!',
    timestamp: new Date('2025-01-18T09:00:00'),
    isRead: true,
    actionUrl: '/dashboard',
    icon: '📊'
  }
];