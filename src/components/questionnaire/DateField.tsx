import React from "react";
import { Pressable, StyleSheet, Text, type View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { formatDisplayDate } from "../../utils/dateInput";
import { webTransition, type InteractiveState } from "../../utils/formStyles";
import { theme } from "../../utils/theme";

interface DateFieldProps {
  value: Date | undefined;
  expanded: boolean;
  onPress: () => void;
  onFocus?: React.ComponentProps<typeof Pressable>["onFocus"];
  onBlur?: () => void;
  placeholder?: string;
  accessibilityLabel?: string;
  error?: boolean;
  ref?: React.Ref<View>;
}

/** The closed state of a date question: looks like an input, opens a calendar. */
export function DateField({
  value,
  expanded,
  onPress,
  onFocus,
  onBlur,
  placeholder,
  accessibilityLabel,
  error = false,
  ref,
}: DateFieldProps) {
  const { t, i18n } = useTranslation();
  const text = value ? formatDisplayDate(value, i18n.language) : placeholder ?? t("form.selectDate");

  return (
    <Pressable
      ref={ref}
      onPress={onPress}
      onFocus={onFocus}
      onBlur={onBlur}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ? `${accessibilityLabel} ${text}` : text}
      aria-expanded={expanded}
      style={({ hovered, pressed }: InteractiveState) => [
        styles.field,
        (hovered || pressed) && styles.fieldHovered,
        error && styles.fieldError,
        expanded && styles.fieldActive,
      ]}
    >
      <Text style={[styles.text, !value && styles.placeholder]}>{text}</Text>
      <Ionicons name="calendar-outline" size={20} color={theme.colors.primary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  field: {
    width: "100%",
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: theme.colors.borderStrong,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.backgroundSecondary,
    ...webTransition,
  },
  fieldHovered: {
    borderColor: theme.colors.primaryBorder,
  },
  fieldActive: {
    borderColor: theme.colors.primary,
  },
  fieldError: {
    borderColor: theme.colors.error,
  },
  text: {
    ...theme.fonts.medium,
    flex: 1,
    fontSize: 16,
    color: theme.colors.textPrimary,
  },
  placeholder: {
    ...theme.fonts.regular,
    color: theme.colors.textSecondary,
  },
});
