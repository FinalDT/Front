'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Card, Modal } from '@/components/ui';
import { AnimatedQuizTimer } from './AnimatedQuizTimer';
import { QuizQuestion, GuestSession } from '@/lib/mockData';
import { Grade, storage, processSvgImage } from '@/lib/utils';
import { generateQuestions } from '@/lib/api';
import { cn } from '@/lib/utils';

interface QuizProps {
  sessionId: string;
}

export function Quiz({ sessionId }: QuizProps) {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const [grade, setGrade] = useState<Grade>('중2');
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [isQuestionsLoading, setIsQuestionsLoading] = useState(true);
  const [questionsError, setQuestionsError] = useState<string | null>(null);

  // Load session and questions
  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const session = storage.get<GuestSession>('guestSession');
        if (!session || session.id !== sessionId) {
          router.push('/try');
          return;
        }

        setGrade(session.grade);

        // API로 문제 생성 요청
        const questions = await generateQuestions(session.gradeNumber, session.semester);
        setQuestions(questions);

        // Load existing answers if any
        const savedAnswers = storage.get<number[]>('quizAnswers');
        if (savedAnswers) {
          setAnswers(savedAnswers);
          // Set current question's answer if exists
          if (savedAnswers[currentQuestion] !== undefined) {
            setSelectedAnswer(savedAnswers[currentQuestion]);
          }
        }

        setIsQuestionsLoading(false);
      } catch (error) {
        console.error('문제 로딩 실패:', error);
        
        // API 호출 실패 시 더 구체적인 에러 메시지 제공
        let errorMessage = '문제를 불러오는 중 오류가 발생했습니다.';
        
        if (error instanceof Error) {
          if (error.message.includes('문제 생성 실패')) {
            errorMessage = '서버에서 문제를 생성하는 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.';
          } else if (error.message.includes('fetch')) {
            errorMessage = '서버에 연결할 수 없습니다. 네트워크 연결을 확인해주세요.';
          } else {
            errorMessage = error.message;
          }
        }
        
        setQuestionsError(errorMessage);
        setIsQuestionsLoading(false);
      }
    };

    loadQuestions();
  }, [sessionId, router]);

  // Update selected answer when question changes
  useEffect(() => {
    if (answers[currentQuestion] !== undefined) {
      setSelectedAnswer(answers[currentQuestion]);
    } else {
      setSelectedAnswer(null);
    }
  }, [currentQuestion, answers]);

  // 문제가 로드되면 타이머 활성화
  useEffect(() => {
    if (questions.length > 0) {
      setIsTimerActive(true);
    }
  }, [questions.length, currentQuestion]);

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const isLastQuestion = currentQuestion === questions.length - 1;

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  // 타이머 시간 초과 처리
  const handleTimeUp = () => {
    // 답을 선택하지 않았으면 자동으로 다음 문제로 넘어감 (답안 -1로 저장)
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = selectedAnswer ?? -1;
    setAnswers(newAnswers);
    storage.set('quizAnswers', newAnswers);

    if (isLastQuestion) {
      // 마지막 문제면 세션 완료 처리
      const session = storage.get<GuestSession>('guestSession');
      if (session) {
        session.answers = newAnswers;
        session.completed = true;
        storage.set('guestSession', session);
        storage.set('lastQuiz', newAnswers);
      }
      router.push(`/results-teaser?session=${sessionId}`);
    } else {
      // 다음 문제로 이동
      setCurrentQuestion(prev => prev + 1);
    }
  };

  const handleNext = async () => {
    if (selectedAnswer === null) return;

    // 타이머 일시정지 (문제 전환 중)
    setIsTimerActive(false);

    const newAnswers = [...answers];
    newAnswers[currentQuestion] = selectedAnswer;
    setAnswers(newAnswers);

    // Save answers to localStorage
    storage.set('quizAnswers', newAnswers);

    if (isLastQuestion) {
      setIsLoading(true);

      // Complete the session
      const session = storage.get<GuestSession>('guestSession');
      if (session) {
        session.answers = newAnswers;
        session.completed = true;
        storage.set('guestSession', session);
        storage.set('lastQuiz', newAnswers);
      }

      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 1000));

      router.push(`/results-teaser?session=${sessionId}`);
    } else {
      setCurrentQuestion(prev => prev + 1);
      // 다음 문제로 넘어가면 타이머 재시작 (useEffect에서 처리)
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      // 타이머 일시정지 (문제 전환 중)
      setIsTimerActive(false);
      setCurrentQuestion(prev => prev - 1);
      // selectedAnswer는 useEffect에서 자동으로 설정됨
    }
  };

  const handleExit = () => {
    setShowExitModal(true);
  };

  const confirmExit = () => {
    // Save current progress
    if (selectedAnswer !== null) {
      const newAnswers = [...answers];
      newAnswers[currentQuestion] = selectedAnswer;
      storage.set('quizAnswers', newAnswers);
    }
    router.push('/');
  };

  // 로딩 상태 표시
  if (isQuestionsLoading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto border-[3px] border-accent border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-ink">문제를 생성하고 있습니다...</p>
        </div>
      </div>
    );
  }

  // 에러 상태 표시
  if (questionsError) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="text-[48px] mb-4">⚠️</div>
          <h2 className="text-[20px] font-bold text-ink mb-2">문제 로딩 실패</h2>
          <p className="text-[14px] text-text-secondary mb-6">
            {questionsError}
          </p>
          <div className="space-y-3">
            <Button
              onClick={() => {
                setQuestionsError(null);
                setIsQuestionsLoading(true);
                // 페이지 새로고침으로 재시도
                window.location.reload();
              }}
              className="w-full"
            >
              다시 시도하기
            </Button>
            <Button
              onClick={() => router.push('/try')}
              variant="outline"
              className="w-full"
            >
              처음부터 다시 시작
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];
  
  if (!question) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <p className="text-ink">문제를 찾을 수 없습니다.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Header - 컨테이너 안에 */}
      <div className="p-4">
        <div className="max-w-4xl mx-auto pt-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <button
                onClick={handleExit}
                className="p-2 border-[3px] border-ink bg-bg hover:bg-accent transition-colors duration-150"
                aria-label="평가 종료"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M15 5L5 15M5 5l10 10" stroke="currentColor" strokeWidth="2" />
                </svg>
              </button>
              <div>
                <h1 className="text-[24px] font-bold text-ink">사전평가</h1>
                <p className="text-[14px] text-text-secondary">{grade} 문제</p>
              </div>
            </div>

            <div className="text-right">
              <div className="text-[14px] font-medium text-ink">
                {currentQuestion + 1} / {questions.length}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Timer - 전체 화면 폭 차지 (여백 없음) */}
      <div className="w-full mb-8">
        <AnimatedQuizTimer
          duration={45}
          onTimeUp={handleTimeUp}
          isActive={isTimerActive}
          questionNumber={currentQuestion}
          className="w-full"
        />
      </div>

      {/* 나머지 컨텐츠 - 컨테이너 안에 */}
      <div className="p-4">
        <div className="max-w-4xl mx-auto">

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="sr-only">
            진행률: {Math.round(progress)}%
          </div>
          <div 
            className="w-full h-3 border-[3px] border-ink bg-bg"
            role="progressbar"
            aria-valuenow={currentQuestion + 1}
            aria-valuemin={1}
            aria-valuemax={questions.length}
            aria-label={`전체 ${questions.length}문항 중 ${currentQuestion + 1}번째 문항`}
          >
            <div
              className="h-full bg-accent transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <Card className="mb-8" padding="xl">
          <div 
            className="space-y-8"
            role="group"
            aria-labelledby="q-title"
          >
            {/* Question */}
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-accent border-[3px] border-ink flex items-center justify-center flex-shrink-0">
                  <span className="text-[14px] font-bold">Q</span>
                </div>
                <div className="flex-1">
                  <h2
                    id="q-title"
                    className="text-[18px] md:text-[20px] font-medium text-ink leading-relaxed"
                  >
                    {question.question}
                  </h2>
                  <div className="mt-2 flex items-center space-x-4">
                    <span className="text-[12px] text-text-tertiary">
                      개념: {question.concept}
                    </span>
                    <span className="text-[12px] text-text-tertiary">
                      난이도: {question.difficulty === 'easy' ? '쉬움' : question.difficulty === 'medium' ? '보통' : '어려움'}
                    </span>
                  </div>
                </div>
              </div>

              {/* 문제 이미지 */}
              {(question.imageSvg || question.image) && (
                <div className="mt-6 p-4 bg-soft-light border-[3px] border-border">
                  {question.imageSvg ? (
                    // SVG 이미지 표시
                    <div className="flex justify-center">
                      <div
                        className="max-w-full max-h-[250px] md:max-h-[350px] overflow-hidden"
                        dangerouslySetInnerHTML={{ __html: processSvgImage(question.imageSvg, 400, 350) }}
                        role="img"
                        aria-label={question.imageAlt || "문제 관련 이미지"}
                      />
                    </div>
                  ) : (
                    // 기존 텍스트 형태 이미지/수식 표시 (호환성)
                    <div className="text-[16px] md:text-[18px] font-mono text-ink text-center">
                      {question.image}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Options */}
            <fieldset className="space-y-3">
              <legend className="sr-only">답 선택</legend>
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  role="radio"
                  aria-checked={selectedAnswer === index}
                  aria-describedby={`option-${index}-label`}
                  className={cn(
                    `
                      w-full p-4 text-left border-[3px] transition-all duration-150
                      hover:shadow-[0_4px_0_rgba(0,0,0,1)] hover:-translate-y-0.5
                      focus:outline-none focus:ring-[3px] focus:ring-accent focus:ring-offset-2
                      min-h-[44px]
                    `,
                    selectedAnswer === index
                      ? 'border-ink bg-accent text-ink shadow-[0_4px_0_rgba(0,0,0,1)]'
                      : 'border-ink bg-bg text-ink'
                  )}
                >
                  <div className="flex items-center space-x-3">
                    <div className={cn(
                      'w-6 h-6 border-[2px] border-ink flex items-center justify-center',
                      selectedAnswer === index ? 'bg-ink' : 'bg-bg'
                    )}>
                      {selectedAnswer === index && (
                        <span className="text-[12px] font-bold text-bg">
                          {String.fromCharCode(65 + index)}
                        </span>
                      )}
                      {selectedAnswer !== index && (
                        <span className="text-[12px] font-bold text-ink">
                          {String.fromCharCode(65 + index)}
                        </span>
                      )}
                    </div>
                    <span id={`option-${index}-label`} className="text-[16px]">{option}</span>
                  </div>
                </button>
              ))}
            </fieldset>

            {/* "I don't know" option */}
            <button
              onClick={() => handleAnswerSelect(-1)}
              role="radio"
              aria-checked={selectedAnswer === -1}
              aria-label="모르겠습니다"
              className={cn(
                `
                  w-full p-3 text-center border-[3px] border-dashed transition-all duration-150
                  hover:shadow-[0_2px_0_rgba(0,0,0,1)] hover:-translate-y-0.5
                  focus:outline-none focus:ring-[3px] focus:ring-accent focus:ring-offset-2
                `,
                selectedAnswer === -1
                  ? 'border-ink bg-ink text-bg'
                  : 'border-ink bg-bg text-text-tertiary hover:opacity-100'
              )}
            >
              <span className="text-[14px]">모르겠어요</span>
            </button>
          </div>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
          >
            이전
          </Button>

          <Button
            onClick={handleNext}
            disabled={selectedAnswer === null}
            isLoading={isLoading}
          >
            {isLastQuestion ? (isLoading ? '제출 중...' : '제출') : '다음'}
          </Button>
        </div>
        </div>
      </div>

      {/* Exit Confirmation Modal */}
      <Modal
        isOpen={showExitModal}
        onClose={() => setShowExitModal(false)}
        title="평가를 종료하시겠습니까?"
      >
        <div className="space-y-4">
          <p className="text-[14px] text-ink">
            현재까지의 진행상황이 저장됩니다.<br />
            평가를 종료하고 홈으로 돌아가시겠습니까?
          </p>
          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={() => setShowExitModal(false)}
              className="flex-1"
            >
              계속하기
            </Button>
            <Button
              onClick={confirmExit}
              className="flex-1"
            >
              종료
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}