import { useState, useEffect } from 'react';

/**
 * 최소 로딩 시간을 보장하여 "번쩍" 거리는 효과를 방지하는 Hook
 *
 * @param isLoading - 실제 로딩 상태
 * @param minimumDuration - 최소 로딩 시간 (ms)
 * @returns 최소 시간이 보장된 로딩 상태
 *
 * @example
 * const isActuallyLoading = fetchData();
 * const isLoading = useMinimumLoadingTime(isActuallyLoading, 800);
 */
export function useMinimumLoadingTime(
  isLoading: boolean,
  minimumDuration: number = 800
): boolean {
  const [isMinimumLoading, setIsMinimumLoading] = useState(isLoading);
  const [startTime, setStartTime] = useState<number | null>(null);

  useEffect(() => {
    if (isLoading && !startTime) {
      // 로딩 시작 - 시작 시간 기록
      setStartTime(Date.now());
      setIsMinimumLoading(true);
    } else if (!isLoading && startTime) {
      // 로딩 종료 - 최소 시간 확인
      const elapsed = Date.now() - startTime;
      const remaining = minimumDuration - elapsed;

      if (remaining > 0) {
        // 최소 시간이 남았으면 대기
        const timer = setTimeout(() => {
          setIsMinimumLoading(false);
          setStartTime(null);
        }, remaining);

        return () => clearTimeout(timer);
      } else {
        // 이미 최소 시간이 지났으면 즉시 종료
        setIsMinimumLoading(false);
        setStartTime(null);
      }
    }
  }, [isLoading, startTime, minimumDuration]);

  return isMinimumLoading;
}

/**
 * 로딩 상태 전환을 부드럽게 만드는 Hook
 * Entry와 Exit 딜레이를 모두 관리
 *
 * @param isLoading - 실제 로딩 상태
 * @param config - 설정 옵션
 * @returns 부드러운 전환이 적용된 로딩 상태와 단계
 */
export function useSmoothLoadingTransition(
  isLoading: boolean,
  config: {
    minimumDuration?: number;
    exitDelay?: number;
  } = {}
): {
  isShowing: boolean;
  phase: 'idle' | 'entering' | 'showing' | 'exiting';
} {
  const { minimumDuration = 800, exitDelay = 300 } = config;

  const [isShowing, setIsShowing] = useState(false);
  const [phase, setPhase] = useState<'idle' | 'entering' | 'showing' | 'exiting'>('idle');
  const [startTime, setStartTime] = useState<number | null>(null);

  useEffect(() => {
    if (isLoading && phase === 'idle') {
      // 로딩 시작
      setPhase('entering');
      setStartTime(Date.now());

      // Entry 애니메이션 후 showing 상태로
      const enterTimer = setTimeout(() => {
        setIsShowing(true);
        setPhase('showing');
      }, 100);

      return () => clearTimeout(enterTimer);
    } else if (!isLoading && phase === 'showing') {
      // 로딩 종료 준비
      const elapsed = startTime ? Date.now() - startTime : 0;
      const minimumRemaining = minimumDuration - elapsed;

      // 최소 시간 보장
      const delay = Math.max(minimumRemaining, 0) + exitDelay;

      const exitTimer = setTimeout(() => {
        setPhase('exiting');

        // Exit 애니메이션 시간
        const finalTimer = setTimeout(() => {
          setIsShowing(false);
          setPhase('idle');
          setStartTime(null);
        }, exitDelay);

        return () => clearTimeout(finalTimer);
      }, delay);

      return () => clearTimeout(exitTimer);
    }
  }, [isLoading, phase, startTime, minimumDuration, exitDelay]);

  return { isShowing, phase };
}
