import React from "react";
import { StepNavigator } from "../shared/StepNavigator";
import { useTranslation } from "react-i18next";
import type { FABSectionKey } from "../../types/fabEligibility";

interface FABSectionNavigatorProps {
  currentSection: FABSectionKey | null;
  sectionOrder: FABSectionKey[];
  onPrevious: () => void;
  onNext: () => void;
  onComplete?: () => void;
  isFirstSection: boolean;
  isLastSection: boolean;
}

export function FABSectionNavigator({
  currentSection,
  sectionOrder,
  onPrevious,
  onNext,
  onComplete,
  isFirstSection,
  isLastSection,
}: FABSectionNavigatorProps) {
  const { t } = useTranslation();
  const currentIndex = currentSection ? sectionOrder.indexOf(currentSection) : 0;
  const progress =
    sectionOrder.length > 0 ? (currentIndex + 1) / sectionOrder.length : 0;

  const handleNext = () => {
    if (isLastSection && onComplete) {
      onComplete();
    } else {
      onNext();
    }
  };

  return (
    <StepNavigator
      progressLabel={t("fab.navigator.stepOf", { current: currentIndex + 1, total: sectionOrder.length })}
      progress={progress}
      previousLabel={t("fab.navigator.previous")}
      onPrevious={onPrevious}
      previousDisabled={isFirstSection}
      nextLabel={isLastSection ? t("fab.navigator.seeResults") : t("fab.navigator.next")}
      onNext={handleNext}
    />
  );
}
