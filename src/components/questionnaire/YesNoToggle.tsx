import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";
import { useTranslation } from "react-i18next";
import { useDesktopLayout } from "../../hooks/useDesktopLayout";
import { webNoOutline, webTransition, type InteractiveState, pressOnSpace } from "../../utils/formStyles";
import { theme } from "../../utils/theme";

interface YesNoToggleProps {
  value: boolean | undefined;
  onValueChange: (value: boolean) => void;
  accessibilityLabel?: string;
  ref?: React.Ref<View>;
}

/** Segmented yes/no control. The group itself can take focus so a stray Enter answers nothing. */
export function YesNoToggle({ value, onValueChange, accessibilityLabel, ref }: YesNoToggleProps) {
  const { t } = useTranslation();
  const isDesktop = useDesktopLayout();

  return (
    <View
      ref={ref}
      tabIndex={-1}
      accessibilityRole="radiogroup"
      accessibilityLabel={accessibilityLabel}
      style={[styles.container, isDesktop && styles.containerDesktop, webNoOutline]}
    >
      {[true, false].map((option) => {
        const selected = value === option;
        return (
          <Pressable
            key={String(option)}
            onPress={() => onValueChange(option)}
            {...pressOnSpace(() => onValueChange(option))}
            accessibilityRole="radio"
            aria-checked={selected}
            style={({ pressed, hovered }: InteractiveState) => [
              styles.option,
              (hovered || pressed) && styles.optionHovered,
              selected && styles.optionSelected,
            ]}
          >
            <Text style={[styles.text, selected && styles.textSelected]}>
              {option ? t("common.yes") : t("common.no")}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 4,
    padding: 4,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.borderLight,
  },
  containerDesktop: {
    maxWidth: 360,
  },
  option: {
    flex: 1,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 9,
    ...webTransition,
  },
  optionHovered: {
    backgroundColor: theme.colors.primarySoft,
  },
  optionSelected: {
    backgroundColor: theme.colors.primary,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 2,
  },
  text: {
    ...theme.fonts.semiBold,
    fontSize: 15,
    color: "#4B5563",
  },
  textSelected: {
    color: "#FFFFFF",
  },
});
