/**
 * Standard Days Method Section Navigator Component
 */

import React from 'react';
import { StepNavigator } from '../shared/StepNavigator';
import { SDMSectionKey } from '../../types/standardDayMethod';

interface StandardDaySectionNavigatorProps {
  currentSection: SDMSectionKey | null;
  progress: number;
  onPrevious: () => void;
  onNext: () => void;
  onComplete?: () => void;
  isFirstSection: boolean;
  isLastSection: boolean;
  canProceed: boolean;
}

export function StandardDaySectionNavigator({
  currentSection,
  progress,
  onPrevious,
  onNext,
  onComplete,
  isFirstSection,
  isLastSection,
  canProceed,
}: StandardDaySectionNavigatorProps) {
  const handleNext = () => {
    if (isLastSection && onComplete) {
      onComplete();
    } else {
      onNext();
    }
  };

  const getSectionLabel = (key: SDMSectionKey | null): string => {
    switch (key) {
      case 'eligibility-info':
        return 'Step 1: Eligibility Information';
      case 'cycle-lengths':
        return 'Step 2: Enter Cycle Lengths';
      case 'lmp-date':
        return 'Step 3: Last Menstrual Period';
      default:
        return 'Standard Days Method Calculator';
    }
  };

  return (
    <StepNavigator
      progressLabel={getSectionLabel(currentSection)}
      progress={progress / 100}
      previousLabel="Previous"
      onPrevious={onPrevious}
      previousDisabled={isFirstSection}
      nextLabel={isLastSection ? 'See Results' : 'Next'}
      onNext={handleNext}
      nextDisabled={!canProceed}
      progressDetail={`${progress}% complete`}
    />
  );
}
