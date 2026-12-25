import React from "react";
import type { SectionQuestion } from "../../types/sections";
import type { AnswerValue } from "../../types/questionnaire";
import { QuestionInput } from "../QuestionInput";
import type { Question } from "../../types/questionnaire";
import type { FocusHandle } from "../../types/focus";
import type { CompletionReason } from "../shared/NumberField";

/**
 * Maps SectionQuestion to Question format for QuestionInput compatibility
 */
function toQuestionFormat(sq: SectionQuestion): Question {
  const base = {
    id: sq.id,
    text: sq.text,
    type: sq.type,
    required: sq.required,
    conditionalOn: sq.conditional
      ? { questionId: sq.conditional.dependsOn, expectedValue: sq.conditional.expectedValue }
      : undefined,
  };

  switch (sq.type) {
    case "numeric":
      return {
        ...base,
        type: "numeric",
        min: sq.validation?.min,
        max: sq.validation?.max,
        unit: sq.metadata?.unit,
      };
    case "select-one":
      return {
        ...base,
        type: "select-one",
        options: sq.metadata?.options ?? [],
      };
    case "select-multiple":
      return {
        ...base,
        type: "select-multiple",
        options: sq.metadata?.options ?? [],
      };
    case "date":
      return {
        ...base,
        type: "date",
        minDate: sq.validation?.minDate,
        maxDate: sq.validation?.maxDate,
      };
    case "blood-pressure":
      return { ...base, type: "blood-pressure" };
    case "lipid-profile":
      return { ...base, type: "lipid-profile" };
    case "cycle-durations":
      return {
        ...base,
        type: "cycle-durations",
        min: sq.validation?.min,
        max: sq.validation?.max,
        unit: sq.metadata?.unit,
        minCycles: sq.metadata?.minCycles,
        maxCycles: sq.metadata?.maxCycles,
      };
    default:
      return { ...base, type: sq.type };
  }
}

interface SectionQuestionInputProps {
  question: SectionQuestion;
  value: AnswerValue | undefined;
  onValueChange: (value: AnswerValue) => void;
  onComplete?: (reason: CompletionReason) => void;
  error?: string;
  ref?: React.Ref<FocusHandle>;
}

export function SectionQuestionInput({
  question,
  value,
  onValueChange,
  onComplete,
  error,
  ref,
}: SectionQuestionInputProps) {
  const questionFormat = toQuestionFormat(question);

  return (
    <QuestionInput
      ref={ref}
      question={questionFormat}
      value={value}
      onValueChange={onValueChange}
      onComplete={onComplete}
      error={error}
    />
  );
}
