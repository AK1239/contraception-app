import React, { useEffect, useImperativeHandle, useRef } from "react";
import { StyleSheet, View } from "react-native";
import { Button, IconButton, Text } from "react-native-paper";
import { useTranslation } from "react-i18next";
import { NumberField, type CompletionReason } from "../shared/NumberField";
import type { AnswerValue, CycleDurationsQuestion } from "../../types/questionnaire";
import type { FocusHandle } from "../../types/focus";
import { theme } from "../../utils/theme";

interface CycleDurationsInputProps {
  question: CycleDurationsQuestion;
  value: AnswerValue | undefined;
  onValueChange: (value: number[]) => void;
  onComplete?: (reason: CompletionReason) => void;
  error?: boolean;
  ref?: React.Ref<FocusHandle>;
}

/** One small field per cycle; 0 marks a field that hasn't been filled in yet. */
export function CycleDurationsInput({
  question,
  value,
  onValueChange,
  onComplete,
  error,
  ref,
}: CycleDurationsInputProps) {
  const { t } = useTranslation();
  const minCycles = question.minCycles ?? 2;
  const maxCycles = question.maxCycles ?? 6;
  const fields = useRef<(FocusHandle | null)[]>([]);
  const focusAddedCycle = useRef(false);

  const stored = Array.isArray(value) ? value : [];
  const visibleCount = Math.min(maxCycles, Math.max(minCycles, stored.length));
  // Blanks keep their position: they may be stored as null
  const durations = Array.from({ length: visibleCount }, (_, i) => {
    const duration = stored[i];
    return typeof duration === "number" ? duration : 0;
  });

  useImperativeHandle(ref, () => ({ focus: () => fields.current[0]?.focus() }), []);

  useEffect(() => {
    if (!focusAddedCycle.current) return;
    focusAddedCycle.current = false;
    fields.current[visibleCount - 1]?.focus();
  }, [visibleCount]);

  const handleFieldComplete = (index: number, reason: CompletionReason) => {
    if (index < visibleCount - 1) {
      fields.current[index + 1]?.focus();
    } else if (reason === "enter" || visibleCount === maxCycles) {
      // While more cycles can still be added, only Enter leaves the question
      onComplete?.(reason);
    }
  };

  return (
    <View>
      <View style={styles.header}>
        <Text style={styles.headerText}>{t("form.requiredCycles")}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{t("form.minCycles", { min: minCycles })}</Text>
        </View>
      </View>
      <View style={styles.grid}>
        {durations.map((duration, index) => (
          <View key={index} style={styles.cell}>
            <NumberField
              ref={(handle) => {
                fields.current[index] = handle;
              }}
              label={t("form.cycleNumber", { number: index + 1 })}
              unit={t("form.days")}
              value={duration > 0 ? duration : undefined}
              onValueChange={(next) =>
                onValueChange(durations.map((d, i) => (i === index ? next ?? 0 : d)))
              }
              onComplete={(reason) => handleFieldComplete(index, reason)}
              min={question.min}
              max={question.max}
              maxLength={2}
              error={error && duration === 0 && index < minCycles}
              style={styles.input}
            />
            {index >= minCycles && (
              <IconButton
                icon="close"
                size={18}
                iconColor={theme.colors.textSecondary}
                accessibilityLabel={t("form.removeCycle", { number: index + 1 })}
                onPress={() => onValueChange(durations.filter((_, i) => i !== index))}
                style={styles.remove}
              />
            )}
          </View>
        ))}
      </View>
      {visibleCount < maxCycles && (
        <Button
          mode="text"
          icon="plus"
          compact
          onPress={() => {
            focusAddedCycle.current = true;
            onValueChange([...durations, 0]);
          }}
          style={styles.add}
          labelStyle={styles.addText}
        >
          {t("form.addCycle", { max: maxCycles })}
        </Button>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  headerText: {
    ...theme.fonts.semiBold,
    fontSize: 14,
    color: "#374151",
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.primarySoft,
  },
  badgeText: {
    ...theme.fonts.semiBold,
    fontSize: 12,
    color: theme.colors.primary,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -6,
    rowGap: 8,
  },
  cell: {
    width: "50%",
    paddingHorizontal: 6,
    flexDirection: "row",
    alignItems: "center",
  },
  input: {
    flex: 1,
    minWidth: 0,
  },
  remove: {
    margin: 0,
    marginTop: 6,
    marginRight: -6,
  },
  add: {
    alignSelf: "flex-start",
    marginTop: 10,
  },
  addText: {
    ...theme.fonts.semiBold,
    fontSize: 14,
  },
});
