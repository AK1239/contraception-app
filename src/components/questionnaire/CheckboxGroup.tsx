import React, { useEffect, useState } from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { Text } from "react-native-paper";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import type { SectionQuestion } from "../../types/sections";
import type { AnswerValue } from "../../types/questionnaire";
import type { AnswerState } from "../../types/rules";
import { useDesktopLayout } from "../../hooks/useDesktopLayout";
import {
  formStyles,
  webNoOutline,
  webTransition,
  type InteractiveState,
  pressOnSpace,
} from "../../utils/formStyles";
import { theme } from "../../utils/theme";

interface CheckboxGroupProps {
  /** All questions belonging to this group (already filtered) */
  questions: SectionQuestion[];
  answers: AnswerState;
  onAnswerChange: (questionId: string, value: AnswerValue) => void;
  errors: Record<string, string>;
  ref?: React.Ref<View>;
}

/**
 * Renders a set of yes-no questions as a single card with tickable checkboxes.
 * Ticking an item sets its answer to `true`; unticking sets it to `false`.
 * The rules engine continues to read each question ID independently.
 * Unanswered (undefined) questions are initialised to `false` on mount so
 * the validator treats them as "No" rather than unanswered.
 */
export function CheckboxGroup({
  questions,
  answers,
  onAnswerChange,
  errors,
  ref,
}: CheckboxGroupProps) {
  const isDesktop = useDesktopLayout();
  const { t } = useTranslation();
  const [isActive, setIsActive] = useState(false);

  // Initialise any unanswered group questions to false on first render
  useEffect(() => {
    for (const q of questions) {
      if (answers[q.id] === undefined) {
        onAnswerChange(q.id, false);
      }
    }
    // Only run on mount (questions list is stable)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const groupTitle =
    questions.find((q) => q.metadata?.groupTitle)?.metadata?.groupTitle ?? "";

  const hasError = questions.some((q) => errors[q.id]);

  return (
    <View
      ref={ref}
      tabIndex={-1}
      onFocus={() => setIsActive(true)}
      onBlur={() => setIsActive(false)}
      style={[
        formStyles.card,
        isDesktop && formStyles.cardDesktop,
        isActive && formStyles.cardActive,
        hasError && formStyles.cardError,
        webNoOutline,
      ]}
    >
      <Text style={[styles.groupTitle, isDesktop && styles.groupTitleDesktop]}>{groupTitle}</Text>

      <View>
        {questions.map((question, index) => {
          const isChecked = answers[question.id] === true;
          const itemError = errors[question.id];

          return (
            <React.Fragment key={question.id}>
              {index > 0 && <View style={styles.divider} />}
              <Pressable
                style={({ pressed, hovered }: InteractiveState) => [
                  styles.item,
                  (hovered || pressed) && styles.itemHovered,
                ]}
                onPress={() => onAnswerChange(question.id, !isChecked)}
                {...pressOnSpace(() => onAnswerChange(question.id, !isChecked))}
                accessibilityRole="checkbox"
                aria-checked={isChecked}
              >
                <View
                  style={[
                    styles.checkbox,
                    isChecked && styles.checkboxChecked,
                  ]}
                >
                  {isChecked && (
                    <Ionicons name="checkmark" size={14} color="#fff" />
                  )}
                </View>
                <Text
                  style={[
                    styles.itemLabel,
                    isChecked && styles.itemLabelChecked,
                  ]}
                >
                  {question.text}
                </Text>
              </Pressable>
              {itemError && (
                <Text style={[formStyles.errorText, styles.itemError]}>{itemError}</Text>
              )}
            </React.Fragment>
          );
        })}
      </View>

      <View style={styles.hintRow}>
        <Ionicons name="information-circle-outline" size={15} color={theme.colors.textSecondary} />
        <Text style={styles.hintText}>{t("form.tickAll")}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  groupTitle: {
    ...theme.fonts.bold,
    fontSize: 15,
    lineHeight: 22,
    color: theme.colors.textPrimary,
    marginBottom: 10,
  },
  groupTitleDesktop: {
    fontSize: 17,
    lineHeight: 26,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.borderLight,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 48,
    paddingVertical: 12,
    paddingHorizontal: 10,
    marginHorizontal: -10,
    borderRadius: 10,
    gap: 14,
    ...webTransition,
  },
  itemHovered: {
    backgroundColor: theme.colors.primaryFaint,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: theme.colors.borderStrong,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.backgroundSecondary,
  },
  checkboxChecked: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  itemLabel: {
    ...theme.fonts.medium,
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    color: "#374151",
  },
  itemLabelChecked: {
    ...theme.fonts.semiBold,
    color: theme.colors.primary,
  },
  hintRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: theme.colors.borderLight,
  },
  hintText: {
    ...theme.fonts.regular,
    flex: 1,
    fontSize: 13,
    color: theme.colors.textSecondary,
  },
  itemError: {
    marginTop: 0,
    marginLeft: 36,
    marginBottom: 4,
  },
});
