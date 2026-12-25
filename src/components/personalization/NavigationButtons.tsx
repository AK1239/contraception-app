import React from "react";
import { StepNavigator } from "../shared/StepNavigator";
import { useTranslation } from "react-i18next";

interface NavigationButtonsProps {
  onPrevious: () => void;
  onNext: () => void;
  isFirstQuestion: boolean;
  isLastQuestion: boolean;
  isGeneratingResults: boolean;
  currentQuestionIndex: number;
  totalQuestions: number;
  progress: number;
}

export const NavigationButtons: React.FC<NavigationButtonsProps> = ({
  onPrevious,
  onNext,
  isFirstQuestion,
  isLastQuestion,
  isGeneratingResults,
  currentQuestionIndex,
  totalQuestions,
  progress,
}) => {
  const { t } = useTranslation();
  return (
    <StepNavigator
      progressLabel={t("personalize.stepOf", { current: currentQuestionIndex + 1, total: totalQuestions })}
      progress={progress}
      previousLabel={t("personalize.previous")}
      onPrevious={onPrevious}
      previousDisabled={isFirstQuestion}
      nextLabel={isLastQuestion ? t("personalize.getResults") : t("personalize.next")}
      onNext={onNext}
      loading={isGeneratingResults}
    />
  );
};
