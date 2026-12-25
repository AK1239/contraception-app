import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTranslation } from "react-i18next";
import { Ionicons } from "@expo/vector-icons";
import { useAppUpdate } from "../hooks/useAppUpdate.web";
import { webTransition, type InteractiveState } from "../utils/formStyles";
import { theme } from "../utils/theme";

/** Offers a new version without reloading by itself, since most forms are lost on reload. */
export default function UpdateBanner() {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { visible, dismiss } = useAppUpdate();

  if (!visible) return null;

  return (
    <View role="status" style={[styles.banner, { paddingTop: insets.top + 8 }]}>
      <View style={styles.icon}>
        <Ionicons name="sparkles" size={18} color={theme.colors.primary} />
      </View>
      <View style={styles.message}>
        <Text style={styles.title}>{t("update.available")}</Text>
        <Text style={styles.hint}>{t("update.hint")}</Text>
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={() => window.location.reload()}
        hitSlop={4}
        style={({ pressed, hovered }: InteractiveState) => [
          styles.button,
          (hovered || pressed) && styles.buttonHovered,
        ]}
      >
        <Text style={styles.buttonText}>{t("update.refresh")}</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t("form.close")}
        onPress={dismiss}
        style={({ pressed, hovered }: InteractiveState) => [
          styles.close,
          (hovered || pressed) && styles.closeHovered,
        ]}
      >
        <Ionicons name="close" size={20} color="#6B7280" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingLeft: 16,
    paddingRight: 8,
    paddingBottom: 8,
    backgroundColor: theme.colors.backgroundSecondary,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.primarySoft,
  },
  icon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.primarySoft,
  },
  message: {
    flex: 1,
  },
  title: {
    ...theme.fonts.semiBold,
    color: "#111827",
    fontSize: 14,
    lineHeight: 20,
  },
  hint: {
    ...theme.fonts.regular,
    color: "#4B5563",
    fontSize: 12,
    lineHeight: 17,
  },
  button: {
    minHeight: 36,
    justifyContent: "center",
    paddingHorizontal: 14,
    borderRadius: 8,
    backgroundColor: theme.colors.primary,
    ...webTransition,
  },
  buttonHovered: {
    opacity: 0.9,
  },
  buttonText: {
    ...theme.fonts.semiBold,
    color: "#FFFFFF",
    fontSize: 13,
  },
  close: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: -8,
    ...webTransition,
  },
  closeHovered: {
    backgroundColor: theme.colors.primaryFaint,
  },
});
