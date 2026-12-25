import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { webNoOutline, webTransition, type InteractiveState, pressOnSpace } from "../../utils/formStyles";
import { theme } from "../../utils/theme";

interface OptionListProps {
  options: Array<{ value: string; label: string }>;
  selected: string[];
  onPress: (value: string) => void;
  /** Tick boxes instead of radio buttons */
  multiple?: boolean;
  /** Shows a "Clear selection" action while something is selected */
  onClear?: () => void;
  accessibilityLabel?: string;
  ref?: React.Ref<View>;
}

/** Tappable option rows for single- and multiple-choice questions. */
export function OptionList({
  options,
  selected,
  onPress,
  multiple = false,
  onClear,
  accessibilityLabel,
  ref,
}: OptionListProps) {
  const { t } = useTranslation();

  return (
    <View
      ref={ref}
      tabIndex={-1}
      accessibilityRole={multiple ? undefined : "radiogroup"}
      accessibilityLabel={accessibilityLabel}
      style={[styles.group, webNoOutline]}
    >
      {options.map((option) => {
        const isSelected = selected.includes(option.value);
        return (
          <Pressable
            key={option.value}
            onPress={() => onPress(option.value)}
            {...pressOnSpace(() => onPress(option.value))}
            accessibilityRole={multiple ? "checkbox" : "radio"}
            aria-checked={isSelected}
            style={({ pressed, hovered }: InteractiveState) => [
              styles.option,
              (hovered || pressed) && styles.optionHovered,
              isSelected && styles.optionSelected,
            ]}
          >
            <View
              style={[
                styles.indicator,
                multiple && styles.indicatorSquare,
                isSelected && styles.indicatorSelected,
              ]}
            >
              {isSelected && <Ionicons name="checkmark" size={14} color="#FFFFFF" />}
            </View>
            <Text style={[styles.text, isSelected && styles.textSelected]}>{option.label}</Text>
          </Pressable>
        );
      })}
      {onClear && selected.length > 0 && (
        <Pressable
          onPress={onClear}
          accessibilityRole="button"
          hitSlop={8}
          style={({ hovered, pressed }: InteractiveState) => [
            styles.clear,
            (hovered || pressed) && styles.clearHovered,
          ]}
        >
          <Text style={styles.clearText}>{t("form.clearSelection")}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  group: {
    gap: 8,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    minHeight: 52,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.backgroundSecondary,
    ...webTransition,
  },
  optionHovered: {
    borderColor: theme.colors.primaryBorder,
    backgroundColor: theme.colors.primaryFaint,
  },
  optionSelected: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primaryFaint,
  },
  indicator: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: theme.colors.borderStrong,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.backgroundSecondary,
  },
  indicatorSquare: {
    borderRadius: 6,
  },
  indicatorSelected: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primary,
  },
  text: {
    ...theme.fonts.medium,
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    color: "#374151",
  },
  textSelected: {
    ...theme.fonts.semiBold,
    color: theme.colors.primary,
  },
  clear: {
    alignSelf: "flex-start",
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: theme.borderRadius.sm,
  },
  clearHovered: {
    backgroundColor: theme.colors.borderLight,
  },
  clearText: {
    ...theme.fonts.medium,
    fontSize: 13,
    color: theme.colors.textSecondary,
  },
});
