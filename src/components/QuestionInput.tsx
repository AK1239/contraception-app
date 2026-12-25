import React, { useImperativeHandle, useRef, useState } from "react";
import { View, StyleSheet, Platform } from "react-native";
import { TextInput, Text } from "react-native-paper";
import { CycleDurationsInput } from "./questionnaire/CycleDurationsInput";
import { DateQuestionInput } from "./questionnaire/DateQuestionInput";
import { OptionList } from "./questionnaire/OptionList";
import { YesNoToggle } from "./questionnaire/YesNoToggle";
import { NumberField, type CompletionReason } from "./shared/NumberField";
import { Question, AnswerValue } from "../types";
import type { FocusHandle } from "../types/focus";
import type { PersonalizationQuestion } from "../constants";
import { useDesktopLayout } from "../hooks/useDesktopLayout";
import { toValidDate } from "../utils/dateInput";
import { formStyles } from "../utils/formStyles";
import { theme } from "../utils/theme";

/** Lets the first control of a question be focused, whatever type it is. */
function useQuestionFocus(ref: React.Ref<FocusHandle> | undefined) {
  /** Text and date controls */
  const fieldRef = useRef<FocusHandle>(null);
  /** Choice groups */
  const groupRef = useRef<View>(null);

  useImperativeHandle(
    ref,
    () => ({
      focus: () => {
        if (fieldRef.current) {
          fieldRef.current.focus();
        } else if (Platform.OS === "web") {
          (groupRef.current as unknown as HTMLElement | null)?.focus({ preventScroll: true });
        }
      },
    }),
    []
  );

  return { fieldRef, groupRef };
}

interface QuestionShellProps {
  text: string;
  required?: boolean;
  /** Read-only statement with no input */
  isInfo?: boolean;
  error?: string;
  children?: React.ReactNode;
}

/** Card, question text and error shared by every question. */
function QuestionShell({ text, required, isInfo, error, children }: QuestionShellProps) {
  const isDesktop = useDesktopLayout();
  const [isActive, setIsActive] = useState(false);

  return (
    <View
      onFocus={() => setIsActive(true)}
      onBlur={() => setIsActive(false)}
      style={[
        formStyles.card,
        isDesktop && formStyles.cardDesktop,
        isActive && formStyles.cardActive,
        !!error && formStyles.cardError,
      ]}
    >
      <Text
        style={[
          styles.questionText,
          isDesktop && styles.questionTextDesktop,
          isInfo && styles.infoText,
        ]}
      >
        {text}
        {required && !isInfo && <Text style={styles.requiredAsterisk}> *</Text>}
      </Text>
      {children && <View style={styles.inputContainer}>{children}</View>}
      {!!error && (
        <Text style={formStyles.errorText} accessibilityLiveRegion="polite">
          {error}
        </Text>
      )}
    </View>
  );
}

interface NumberFieldConfig {
  key: string;
  label: string;
  unit?: string;
  min?: number;
  max?: number;
}

interface NumberFieldGroupProps {
  fields: NumberFieldConfig[];
  /** 0 and undefined both mean "not entered" */
  values: Record<string, number | undefined>;
  onFieldChange: (key: string, value: number | undefined) => void;
  onComplete?: (reason: CompletionReason) => void;
  error?: boolean;
  ref?: React.Ref<FocusHandle>;
}

/** Several numbers answering one question; finishing one moves to the next. */
function NumberFieldGroup({
  fields,
  values,
  onFieldChange,
  onComplete,
  error,
  ref,
}: NumberFieldGroupProps) {
  const handles = useRef<(FocusHandle | null)[]>([]);
  useImperativeHandle(ref, () => ({ focus: () => handles.current[0]?.focus() }), []);

  return (
    <View style={styles.fieldGroup}>
      {fields.map((field, index) => (
        <NumberField
          key={field.key}
          ref={(handle) => {
            handles.current[index] = handle;
          }}
          label={field.label}
          unit={field.unit}
          min={field.min}
          max={field.max}
          value={values[field.key] || undefined}
          onValueChange={(next) => onFieldChange(field.key, next)}
          onComplete={(reason) => {
            const nextField = handles.current[index + 1];
            if (nextField) nextField.focus();
            else onComplete?.(reason);
          }}
          error={error}
          style={styles.groupField}
        />
      ))}
    </View>
  );
}

// Limits mirror answerValidators; they only decide when an entry is complete
const BLOOD_PRESSURE_FIELDS: NumberFieldConfig[] = [
  { key: "systolic", label: "Systolic (top)", unit: "mmHg", min: 60, max: 250 },
  { key: "diastolic", label: "Diastolic (bottom)", unit: "mmHg", min: 40, max: 150 },
];

const LIPID_FIELDS: NumberFieldConfig[] = [
  { key: "ldl", label: "LDL", unit: "mg/dL", min: 0, max: 500 },
  { key: "hdl", label: "HDL", unit: "mg/dL", min: 0, max: 150 },
  { key: "cholesterol", label: "Total Cholesterol", unit: "mg/dL", min: 0, max: 500 },
  { key: "triglyceride", label: "Triglyceride", unit: "mg/dL", min: 0, max: 1000 },
];

const HEIGHT_WEIGHT_FIELDS: NumberFieldConfig[] = [
  { key: "height", label: "Height", unit: "cm" },
  { key: "weight", label: "Weight", unit: "kg" },
];

interface QuestionInputProps {
  question: Question;
  value: AnswerValue | undefined;
  onValueChange: (value: AnswerValue) => void;
  /** A typed answer is finished and the form may move on */
  onComplete?: (reason: CompletionReason) => void;
  error?: string;
  ref?: React.Ref<FocusHandle>;
}

export function QuestionInput({
  question,
  value,
  onValueChange,
  onComplete,
  error,
  ref,
}: QuestionInputProps) {
  const { fieldRef, groupRef } = useQuestionFocus(ref);
  // The store treats an undefined answer as "not answered"
  const clearAnswer = () => onValueChange(undefined as unknown as AnswerValue);

  const renderInput = () => {
    switch (question.type) {
      case "yes-no":
        return (
          <YesNoToggle
            ref={groupRef}
            value={value as boolean | undefined}
            onValueChange={onValueChange}
            accessibilityLabel={question.text}
          />
        );

      case "cycle-durations":
        return (
          <CycleDurationsInput
            ref={fieldRef}
            question={question}
            value={value}
            onValueChange={onValueChange}
            onComplete={onComplete}
            error={!!error}
          />
        );

      case "numeric":
        return (
          <NumberField
            ref={fieldRef}
            value={typeof value === "number" ? value : undefined}
            onValueChange={(next) => (next === undefined ? clearAnswer() : onValueChange(next))}
            onComplete={onComplete}
            unit={question.unit}
            min={question.min}
            max={question.max}
            error={!!error}
            accessibilityLabel={question.text}
            style={styles.singleField}
          />
        );

      case "select-one":
        // Without options this is a read-only statement
        if (question.options.length === 0) return null;
        return (
          <OptionList
            ref={groupRef}
            options={question.options}
            selected={typeof value === "string" ? [value] : []}
            // Tapping the selected option again clears it
            onPress={(option) => (option === value ? clearAnswer() : onValueChange(option))}
            onClear={clearAnswer}
            accessibilityLabel={question.text}
          />
        );

      case "select-multiple": {
        const selected = Array.isArray(value) ? (value as string[]) : [];
        return (
          <OptionList
            ref={groupRef}
            multiple
            options={question.options}
            selected={selected}
            onPress={(option) => {
              const isSelected = selected.includes(option);
              if (option === "none") {
                // "None of the above" replaces every other selection
                onValueChange(isSelected ? [] : ["none"]);
                return;
              }
              const others = selected.filter((v) => v !== "none" && v !== option);
              onValueChange(isSelected ? others : [...others, option]);
            }}
            accessibilityLabel={question.text}
          />
        );
      }

      case "blood-pressure": {
        const reading = {
          systolic: 0,
          diastolic: 0,
          ...(value as { systolic: number; diastolic: number } | undefined),
        };
        return (
          <NumberFieldGroup
            ref={fieldRef}
            fields={BLOOD_PRESSURE_FIELDS}
            values={reading}
            onFieldChange={(key, next) => onValueChange({ ...reading, [key]: next ?? 0 })}
            onComplete={onComplete}
            error={!!error}
          />
        );
      }

      case "lipid-profile": {
        const profile = {
          ldl: 0,
          hdl: 0,
          cholesterol: 0,
          triglyceride: 0,
          ...(value as
            | { ldl: number; hdl: number; cholesterol: number; triglyceride: number }
            | undefined),
        };
        return (
          <NumberFieldGroup
            ref={fieldRef}
            fields={LIPID_FIELDS}
            values={profile}
            onFieldChange={(key, next) => onValueChange({ ...profile, [key]: next ?? 0 })}
            onComplete={onComplete}
            error={!!error}
          />
        );
      }

      case "date":
        return (
          <View style={styles.singleField}>
            <DateQuestionInput
              ref={fieldRef}
              value={toValidDate(value)}
              onValueChange={onValueChange}
              minDate={question.minDate ?? new Date(1900, 0, 1)}
              maxDate={question.maxDate ?? new Date()}
              accessibilityLabel={question.text}
              error={!!error}
            />
          </View>
        );

      default:
        return (
          <TextInput
            mode="outlined"
            value={value?.toString() || ""}
            onChangeText={(text: string) => onValueChange(text)}
            error={!!error}
          />
        );
    }
  };

  return (
    <QuestionShell
      text={question.text}
      required={question.required}
      isInfo={question.type === "select-one" && question.options.length === 0}
      error={error}
    >
      {renderInput()}
    </QuestionShell>
  );
}

/** Stored frequency values mapped back to their option text */
const FREQUENCY_LABELS: Record<string, string> = {
  daily: "Every day",
  "every-3-weeks": "Every 3 weeks",
  "every-3-months": "Every 3 months",
  "every-3-years": "Every 3 years",
  "every-8-years": "Every 8 years",
};

interface PersonalizationInputProps {
  question: PersonalizationQuestion;
  value?: AnswerValue;
  onValueChange: (value: AnswerValue) => void;
  error?: string;
}

export const PersonalizationInput: React.FC<PersonalizationInputProps> = ({
  question,
  value,
  onValueChange,
  error,
}) => {
  const renderInput = () => {
    switch (question.type) {
      case "yes-no":
        return (
          <YesNoToggle
            value={value as boolean | undefined}
            onValueChange={onValueChange}
            accessibilityLabel={question.text}
          />
        );

      case "height-weight": {
        const measurements = (value as { height?: number; weight?: number } | undefined) ?? {};
        return (
          <NumberFieldGroup
            fields={HEIGHT_WEIGHT_FIELDS}
            values={measurements}
            onFieldChange={(key, next) => onValueChange({ ...measurements, [key]: next })}
            error={!!error}
          />
        );
      }

      case "select-one": {
        const selected =
          question.id === "preferredFrequency" && typeof value === "string"
            ? FREQUENCY_LABELS[value] ?? value
            : value;
        return (
          <OptionList
            options={(question.options ?? []).map((option) => ({ value: option, label: option }))}
            selected={typeof selected === "string" ? [selected] : []}
            onPress={onValueChange}
            accessibilityLabel={question.text}
          />
        );
      }

      case "numeric":
        return (
          <NumberField
            value={typeof value === "number" ? value : undefined}
            onValueChange={(next) => onValueChange(next ?? "")}
            placeholder={`Enter BMI (${question.validation?.min}-${question.validation?.max})`}
            accessibilityLabel={question.text}
            error={!!error}
            style={styles.singleField}
          />
        );

      default:
        return null;
    }
  };

  return (
    <QuestionShell text={question.text} error={error}>
      {renderInput()}
    </QuestionShell>
  );
};

const styles = StyleSheet.create({
  questionText: {
    ...theme.fonts.bold,
    fontSize: 15,
    lineHeight: 22,
    color: theme.colors.textPrimary,
  },
  questionTextDesktop: {
    fontSize: 17,
    lineHeight: 26,
  },
  infoText: {
    ...theme.fonts.regular,
    color: "#374151",
  },
  requiredAsterisk: {
    color: theme.colors.error,
  },
  inputContainer: {
    marginTop: 14,
  },
  singleField: {
    width: "100%",
    maxWidth: 360,
  },
  fieldGroup: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 12,
  },
  groupField: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 200,
    minWidth: 0,
  },
});
