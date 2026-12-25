import React, { useEffect, useRef } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { RootState } from "../../src/store";
import { useEligibleMethods } from "../../src/hooks/useEligibleMethods";
import { usePersonalizationQuestions } from "../../src/hooks/usePersonalizationQuestions";
import { usePersonalizationValidation } from "../../src/hooks/usePersonalizationValidation";
import { usePersonalizationNavigation } from "../../src/hooks/usePersonalizationNavigation";
import { LoadingOverlay, LoadingSpinner } from "../../src/components/shared";
import {
  PersonalizationHeader,
  QuestionCard,
  NavigationButtons,
} from "../../src/components/personalization";
import { getFrequencyValue } from "../../src/constants/questions";
import { useDesktopLayout } from "../../src/hooks/useDesktopLayout";
import type { AnswerValue } from "../../src/types";
import { formStyles } from "../../src/utils/formStyles";
import { getVisibleQuestions } from "../../src/utils/questionVisibility";

/** Lets the selected state show before the next question appears. */
const AUTO_ADVANCE_DELAY = 300;

export default function PersonalizePage() {
  const { t } = useTranslation();
  const isDesktop = useDesktopLayout();
  const { personalization } = useSelector((state: RootState) => state.questionnaire);
  
  // Check eligible methods and handle redirects
  const { eligibleMethods, mecScores, isCheckingEligibility } = useEligibleMethods();
  
  // Manage question visibility and navigation
  const {
    visibleQuestions,
    currentQuestion,
    currentQuestionIndex,
    isLastQuestion,
    progress,
    goToNext,
    goToPrevious,
  } = usePersonalizationQuestions();
  
  // Handle validation
  const { errors, validateCurrentQuestion, clearError } = usePersonalizationValidation(
    currentQuestion
  );
  
  // Handle navigation and result generation
  const { isGeneratingResults, handleNext, handleAnswerChange } = usePersonalizationNavigation(
    eligibleMethods,
    mecScores,
    currentQuestion?.id,
    isLastQuestion,
    validateCurrentQuestion,
    goToNext,
    clearError
  );

  // The timer outlives the render that starts it, so call the current goToNext
  const goToNextRef = useRef(goToNext);
  useEffect(() => {
    goToNextRef.current = goToNext;
  });
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const cancelAutoAdvance = () => clearTimeout(advanceTimer.current);
  useEffect(() => cancelAutoAdvance, [currentQuestionIndex]);

  /** Choosing an option moves on, except where the next step would be the results. */
  const handleSelection = (value: AnswerValue) => {
    cancelAutoAdvance();
    handleAnswerChange(value);
    if (currentQuestion?.type !== "yes-no" && currentQuestion?.type !== "select-one") return;

    const storedValue = typeof value === "string" ? getFrequencyValue(value) : value;
    const questions = getVisibleQuestions({
      ...personalization.answers,
      [currentQuestion.id]: storedValue,
    });
    if (currentQuestionIndex < questions.length - 1) {
      advanceTimer.current = setTimeout(() => goToNextRef.current(), AUTO_ADVANCE_DELAY);
    }
  };

  // Show loading state while checking eligibility
  if (isCheckingEligibility) {
    return (
      <View style={styles.container}>
        <LoadingSpinner
          message={t("personalize.loadingQuestions")}
          centered
        />
      </View>
    );
  }

  // Show loading state if no current question
  if (!currentQuestion) {
    return (
      <View style={styles.container}>
        <LoadingSpinner
          message={t("personalize.preparingQuestions")}
          centered
        />
      </View>
    );
  }

  return (
    <>
      <LoadingOverlay
        visible={isGeneratingResults}
        message={t("personalize.generatingResults")}
      />
      <View style={styles.container}>
        <ScrollView 
          key={currentQuestionIndex}
          style={styles.scrollView}
          contentContainerStyle={[styles.scrollContent, isDesktop && styles.scrollContentDesktop]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={formStyles.column}>
            <PersonalizationHeader
              currentQuestionIndex={currentQuestionIndex}
              totalQuestions={visibleQuestions.length}
              progress={progress}
            />

            <QuestionCard
              question={currentQuestion}
              value={personalization.answers[currentQuestion.id]}
              onValueChange={handleSelection}
              error={errors[currentQuestion.id]}
            />
          </View>
        </ScrollView>

        <NavigationButtons
          onPrevious={() => {
            cancelAutoAdvance();
            goToPrevious();
          }}
          onNext={() => {
            cancelAutoAdvance();
            handleNext();
          }}
          isFirstQuestion={currentQuestionIndex === 0}
          isLastQuestion={isLastQuestion}
          isGeneratingResults={isGeneratingResults}
          currentQuestionIndex={currentQuestionIndex}
          totalQuestions={visibleQuestions.length}
          progress={progress}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 48,
  },
  scrollContentDesktop: {
    paddingHorizontal: 32,
    paddingTop: 28,
  },
});
