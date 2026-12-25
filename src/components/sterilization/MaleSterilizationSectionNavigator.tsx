import React from "react";
import { StepNavigator } from "../shared/StepNavigator";
import { useTranslation } from "react-i18next";
import type { MaleSterilizationSectionKey } from "../../types/maleSterilizationEligibility";

interface MaleSterilizationSectionNavigatorProps {
  currentSection: MaleSterilizationSectionKey | null;
  sectionOrder: MaleSterilizationSectionKey[];
  onPrevious: () => void;
  onNext: () => void;
  onComplete?: () => void;
  isFirstSection: boolean;
  isLastSection: boolean;
}

export function MaleSterilizationSectionNavigator({
  currentSection,
  sectionOrder,
  onPrevious,
  onNext,
  onComplete,
  isFirstSection,
  isLastSection,
}: MaleSterilizationSectionNavigatorProps) {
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
      progressLabel={t("sterilization.navigator.sectionOf", { current: currentIndex + 1, total: sectionOrder.length })}
      progress={progress}
      previousLabel={t("sterilization.navigator.previous")}
      onPrevious={onPrevious}
      previousDisabled={isFirstSection}
      nextLabel={isLastSection ? t("sterilization.navigator.seeResults") : t("sterilization.navigator.next")}
      onNext={handleNext}
    />
  );
}
