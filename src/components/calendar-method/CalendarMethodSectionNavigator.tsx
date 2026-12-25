/**
 * Calendar Method Section Navigator Component
 */

import React from 'react';
import { StepNavigator } from '../shared/StepNavigator';
import { useTranslation } from 'react-i18next';
import { CalendarMethodSectionKey } from '../../types/calendarMethod';

interface CalendarMethodSectionNavigatorProps {
  currentSection: CalendarMethodSectionKey | null;
  progress: number;
  onPrevious: () => void;
  onNext: () => void;
  onComplete?: () => void;
  isFirstSection: boolean;
  isLastSection: boolean;
  canProceed: boolean;
}

export function CalendarMethodSectionNavigator({
  currentSection,
  progress,
  onPrevious,
  onNext,
  onComplete,
  isFirstSection,
  isLastSection,
  canProceed,
}: CalendarMethodSectionNavigatorProps) {
  const { t } = useTranslation();
  const handleNext = () => {
    if (isLastSection && onComplete) {
      onComplete();
    } else {
      onNext();
    }
  };

  const getSectionLabel = (key: CalendarMethodSectionKey | null): string => {
    switch (key) {
      case 'eligibility-info':
        return t('calendar.navigator.step1');
      case 'cycle-lengths':
        return t('calendar.navigator.step2');
      case 'lmp-date':
        return t('calendar.navigator.step3');
      default:
        return t('calendar.navigator.default');
    }
  };

  return (
    <StepNavigator
      progressLabel={getSectionLabel(currentSection)}
      progress={progress / 100}
      previousLabel={t('calendar.navigator.previous')}
      onPrevious={onPrevious}
      previousDisabled={isFirstSection}
      nextLabel={isLastSection ? t('calendar.navigator.seeResults') : t('calendar.navigator.next')}
      onNext={handleNext}
      nextDisabled={!canProceed}
      progressDetail={t('calendar.navigator.progressComplete', { progress })}
    />
  );
}
