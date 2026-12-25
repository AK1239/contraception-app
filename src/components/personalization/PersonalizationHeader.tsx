import React from "react";
import { View, StyleSheet } from "react-native";
import { Text } from "react-native-paper";
import { useTranslation } from "react-i18next";
import { useDesktopLayout } from "../../hooks/useDesktopLayout";
import { theme } from "../../utils/theme";

interface PersonalizationHeaderProps {
  currentQuestionIndex: number;
  totalQuestions: number;
  progress: number;
}

export const PersonalizationHeader: React.FC<PersonalizationHeaderProps> = ({
  totalQuestions,
}) => {
  const { t } = useTranslation();
  const isDesktop = useDesktopLayout();
  return (
    <View style={styles.header}>
      <Text style={[styles.title, isDesktop && styles.titleDesktop]}>
        {t("personalize.title")}
      </Text>
      <View style={styles.questionCountBadge}>
        <Text style={styles.questionCountText}>
          {totalQuestions === 1
            ? t("personalize.questionsCount", { count: totalQuestions })
            : t("personalize.questionsCountPlural", { count: totalQuestions })}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    marginBottom: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  title: {
    ...theme.fonts.bold,
    flex: 1,
    fontSize: 19,
    lineHeight: 26,
    color: theme.colors.textPrimary,
  },
  titleDesktop: {
    fontSize: 24,
    lineHeight: 32,
  },
  questionCountBadge: {
    backgroundColor: theme.colors.primarySoft,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: theme.borderRadius.xl,
  },
  questionCountText: {
    ...theme.fonts.semiBold,
    fontSize: 12,
    color: theme.colors.primary,
  },
});
