'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'dots' | 'ring' | 'pulse' | 'bounce';
  className?: string;
}

/**
 * Modern, performant loading animations using framer-motion
 * Optimized for minimal resource usage
 */
export function LoadingSpinner({
  size = 'md',
  variant = 'dots',
  className
}: LoadingSpinnerProps) {
  const sizes = {
    sm: { container: 'w-8 h-8', dot: 'w-2 h-2' },
    md: { container: 'w-12 h-12', dot: 'w-3 h-3' },
    lg: { container: 'w-16 h-16', dot: 'w-4 h-4' },
    xl: { container: 'w-24 h-24', dot: 'w-6 h-6' }
  };

  if (variant === 'dots') {
    return (
      <div className={cn('flex items-center justify-center space-x-2', className)}>
        {[0, 1, 2].map((index) => (
          <motion.div
            key={index}
            className={cn('bg-accent rounded-full', sizes[size].dot)}
            animate={{
              y: ['0%', '-50%', '0%'],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              delay: index * 0.15,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
    );
  }

  if (variant === 'ring') {
    return (
      <div className={cn('relative', sizes[size].container, className)}>
        <motion.div
          className="absolute inset-0 border-4 border-accent/20 rounded-full"
          aria-hidden="true"
        />
        <motion.div
          className="absolute inset-0 border-4 border-transparent border-t-accent rounded-full"
          animate={{ rotate: 360 }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </div>
    );
  }

  if (variant === 'pulse') {
    return (
      <motion.div
        className={cn('bg-accent rounded-full', sizes[size].container, className)}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [1, 0.6, 1],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    );
  }

  // bounce variant
  return (
    <motion.div
      className={cn('bg-accent border-4 border-ink shadow-[6px_6px_0px_0px_#000]', sizes[size].container, className)}
      animate={{
        y: [0, -20, 0],
        rotate: [0, 5, -5, 0],
      }}
      transition={{
        duration: 0.8,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <div className="w-full h-full flex items-center justify-center text-2xl">
        💥
      </div>
    </motion.div>
  );
}

/**
 * Full-screen loading overlay with message
 * 부드러운 entry/exit 애니메이션 포함
 */
export function LoadingOverlay({
  message = '로딩 중...',
  submessage,
}: {
  message?: string;
  submessage?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: 0.3,
        ease: 'easeInOut'
      }}
      className="fixed inset-0 bg-bg/80 backdrop-blur-sm z-50 flex items-center justify-center"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 10, opacity: 0 }}
        transition={{
          duration: 0.4,
          ease: [0.4, 0, 0.2, 1] // Custom easing for smooth feel
        }}
        className="text-center space-y-6"
      >
        <LoadingSpinner size="xl" variant="bounce" />

        <div className="space-y-2">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ delay: 0.1, duration: 0.3 }}
            className="text-2xl font-bold text-ink"
          >
            {message}
          </motion.p>

          {submessage && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ delay: 0.2, duration: 0.3 }}
              className="text-sm text-text-secondary"
            >
              {submessage}
            </motion.p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

/**
 * Skeleton loading for content
 */
export function SkeletonBox({ className }: { className?: string }) {
  return (
    <motion.div
      className={cn('bg-ink/10 border-[3px] border-ink/20', className)}
      animate={{
        opacity: [0.5, 0.8, 0.5],
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
}
