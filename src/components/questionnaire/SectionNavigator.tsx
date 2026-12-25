import React from "react";
import { StepNavigator } from "../shared/StepNavigator";
import { useTranslation } from "react-i18next";
import type { SectionKey } from "../../types/rules";
import { SECTION_ORDER } from "../../utils/sectionNavigation";

interface SectionNavigatorProps {
  currentSection: SectionKey | null;
  onPrevious: () => void;
  onNext: () => void;
  onComplete?: () => void;
  isFirstSection: boolean;
  isLastSection: boolean;
  isSubmitting?: boolean;
}

export function SectionNavigator({
  currentSection,
  onPrevious,
  onNext,
  onComplete,
  isFirstSection,
  isLastSection,
  isSubmitting = false,
}: SectionNavigatorProps) {
  const { t } = useTranslation();
  const currentIndex = currentSection ? SECTION_ORDER.indexOf(currentSection) : 0;
  const progress = SECTION_ORDER.length > 0 ? (currentIndex + 1) / SECTION_ORDER.length : 0;

  const handleNext = () => {
    if (isLastSection && onComplete) {
      onComplete();
    } else {
      onNext();
    }
  };

  return (
    <StepNavigator
      progressLabel={t("mec.stepOf", { current: currentIndex + 1, total: SECTION_ORDER.length })}
      progress={progress}
      previousLabel={t("mec.previous")}
      onPrevious={onPrevious}
      previousDisabled={isFirstSection}
      nextLabel={isLastSection ? t("mec.seeResults") : t("mec.next")}
      onNext={handleNext}
      loading={isSubmitting}
    />
  );
}
