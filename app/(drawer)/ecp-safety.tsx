import React, { useCallback, useState } from "react";
import { View, StyleSheet } from "react-native";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../src/store";
import {
  setECPAnswer,
  setECPEvaluationResult,
  resetECPSafety,
} from "../../src/store/slices/ecpSafety";
import { useTranslatedEcpSections } from "../../src/hooks/useTranslatedEcpSections";
import { SectionPage } from "../../src/components/questionnaire";
import { StepNavigator } from "../../src/components/shared/StepNavigator";
import { ECPResults } from "../../src/components/ecp/ECPResults";
import { evaluateECPSafety } from "../../src/engine/ecpSafetyEngine";
import { useSectionValidation } from "../../src/hooks/useSectionValidation";
import type { AnswerValue } from "../../src/types/questionnaire";
import type { ECPAnswerState } from "../../src/config/ecpSections";

export default function ECPSafetyScreen() {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const { validateSection } = useSectionValidation();
  const ecpSections = useTranslatedEcpSections();

  const { answers, evaluationResult } = useSelector(
    (state: RootState) => state.ecpSafety
  );

  const ecpAnswers = answers as ECPAnswerState;
  const section = ecpSections[0];

  const handleAnswerChange = useCallback(
    (questionId: string, value: AnswerValue) => {
      dispatch(setECPAnswer({ questionId, value }));
    },
    [dispatch]
  );

  const runEvaluation = useCallback(() => {
    const result = evaluateECPSafety(ecpAnswers);
    dispatch(setECPEvaluationResult(result));
  }, [ecpAnswers, dispatch]);

  const handleGetResults = useCallback(() => {
    if (!section) return;

    const errors = validateSection(
      section,
      answers as Record<string, AnswerValue | undefined>
    );
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }
    setValidationErrors({});
    runEvaluation();
  }, [section, answers, validateSection, runEvaluation]);

  const handleStartOver = useCallback(() => {
    dispatch(resetECPSafety());
  }, [dispatch]);

  const handleGoBack = useCallback(() => {
    dispatch(setECPEvaluationResult(null));
  }, [dispatch]);

  if (evaluationResult) {
    return (
      <View style={styles.container}>
        <ECPResults
          result={evaluationResult}
          onStartOver={handleStartOver}
          onGoBack={handleGoBack}
        />
      </View>
    );
  }

  if (!section) {
    return <View style={styles.container} />;
  }

  return (
    <View style={styles.container}>
      <SectionPage
        section={section}
        answers={answers as Record<string, AnswerValue | undefined>}
        onAnswerChange={handleAnswerChange}
        errors={validationErrors}
      />
      <StepNavigator nextLabel={t("ecp.getResults")} onNext={handleGetResults} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
});
