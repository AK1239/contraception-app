import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { Text, Card, Divider, Button } from "react-native-paper";
import { useTranslation } from "react-i18next";
import type {
  CuIUCDDecision,
  CuIUCDResult,
  ECPSafetyResult,
  ECPMethodResult,
} from "../../types/ecpSafety";
import { theme } from "../../utils/theme";

interface ECPResultsProps {
  result: ECPSafetyResult;
  onStartOver?: () => void;
  onGoBack?: () => void;
}

const SAFETY_COLORS: Record<string, string> = {
  SAFE: theme.colors.success,
  USE_WITH_CAUTION: theme.colors.warning,
  AVOID: theme.colors.error,
};

const CU_IUCD_COLORS: Record<CuIUCDDecision, string> = {
  RECOMMENDED: theme.colors.success,
  GENERALLY_AVOID: theme.colors.warning,
  DO_NOT_INSERT: theme.colors.error,
  OUTSIDE_WINDOW: theme.colors.textSecondary,
};

const CU_IUCD_CHECKS = [
  "timing",
  "pregnancy",
  "infection",
  "bleeding",
  "screening",
  "notExcluded",
];
const CU_IUCD_COUNSELLING = ["effective", "bleeding", "sti", "removal", "ectopic"];

function CuIUCDCard({ cuIUCD, t }: { cuIUCD: CuIUCDResult; t: (key: string) => string }) {
  const color = CU_IUCD_COLORS[cuIUCD.decision];

  return (
    <Card style={[styles.methodCard, { borderLeftColor: color }]} mode="outlined">
      <Card.Content style={styles.cardContent}>
        <View style={styles.methodHeader}>
          <Text variant="titleSmall" style={styles.methodName}>
            {t("ecp.cuIUCD.name")}
          </Text>
          <View style={[styles.badge, { backgroundColor: color + "25" }]}>
            <Text variant="labelMedium" style={[styles.badgeText, { color }]}>
              {t(`ecp.cuIUCD.decision.${cuIUCD.decision}`)}
            </Text>
          </View>
        </View>
        <Text variant="bodySmall" style={styles.eligibility}>
          {t(`ecp.cuIUCD.explanation.${cuIUCD.decision}`)}
        </Text>
        {cuIUCD.conditions.map(({ id, mec }) => (
          <Text key={id} variant="bodySmall" style={styles.conditionItem}>
            •{" "}
            {t(id === "assault_high_STI_risk" ? "ecp.cuIUCD.highSTIRisk" : `ecp.questions.${id}`)}{" "}
            (MEC {mec})
          </Text>
        ))}
      </Card.Content>
    </Card>
  );
}

function BulletSection({ title, items }: { title: string; items: string[] }) {
  return (
    <View style={styles.section}>
      <Text variant="titleSmall" style={styles.sectionTitle}>
        {title}
      </Text>
      <View style={styles.doseBox}>
        {items.map((item) => (
          <Text key={item} variant="bodySmall" style={styles.doseItem}>
            • {item}
          </Text>
        ))}
      </View>
    </View>
  );
}

function MethodResultCard({
  methodResult,
  t,
}: {
  methodResult: ECPMethodResult;
  t: (key: string) => string;
}) {
  // Past 120 hours a "safe" badge would read as advice to use the pill
  const outsideWindow = methodResult.eligibility === "NOT_RECOMMENDED";
  const borderColor = outsideWindow
    ? theme.colors.textSecondary
    : SAFETY_COLORS[methodResult.safetyClassification] ?? theme.colors.textSecondary;

  return (
    <Card style={[styles.methodCard, { borderLeftColor: borderColor }]} mode="outlined">
      <Card.Content style={styles.cardContent}>
        <View style={styles.methodHeader}>
          <Text variant="titleSmall" style={styles.methodName}>
            {t(methodResult.methodNameKey)}
          </Text>
          <View style={[styles.badge, { backgroundColor: borderColor + "25" }]}>
            <Text variant="labelMedium" style={[styles.badgeText, { color: borderColor }]}>
              {outsideWindow
                ? t("ecp.cuIUCD.decision.OUTSIDE_WINDOW")
                : t(`ecp.safety.${methodResult.safetyClassification}`)}
            </Text>
          </View>
        </View>
        <Text variant="bodySmall" style={styles.eligibility}>
          {t(`ecp.eligibility.${methodResult.eligibility}`)} • MEC {methodResult.mec}
        </Text>
      </Card.Content>
    </Card>
  );
}

export function ECPResults({ result, onStartOver, onGoBack }: ECPResultsProps) {
  const { t } = useTranslation();

  if (result.notApplicable) {
    return (
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.notApplicableSection}>
          <Text variant="titleMedium" style={styles.notApplicableTitle}>
            {t("ecp.results.notApplicableTitle")}
          </Text>
          <Text variant="bodyLarge" style={styles.notApplicableMessage}>
            {result.notApplicableMessageKey
              ? t(result.notApplicableMessageKey)
              : result.notApplicableMessage}
          </Text>
          {onStartOver && (
            <Button
              mode="outlined"
              onPress={onStartOver}
              icon="refresh"
              style={styles.startOverButton}
              labelStyle={styles.buttonLabel}
            >
              {t("common.startOver")}
            </Button>
          )}
        </View>
      </ScrollView>
    );
  }

  const cuIUCD = result.cuIUCD;
  const mayInsert =
    cuIUCD?.decision === "RECOMMENDED" || cuIUCD?.decision === "GENERALLY_AVOID";
  const pillsInWindow = result.lng?.eligibility !== "NOT_RECOMMENDED";

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text variant="titleLarge" style={styles.mainTitle}>
        {t("ecp.results.mainTitle")}
      </Text>
      <Text variant="bodySmall" style={styles.subtitle}>
        {t("ecp.results.subtitle")}
      </Text>

      {/* Recommended option */}
      {result.recommendedOption && (
        <View style={styles.section}>
          <Text variant="titleSmall" style={styles.sectionTitle}>
            {t("ecp.results.recommendedOption")}
          </Text>
          <Card style={styles.recommendedCard} mode="outlined">
            <Card.Content>
              <Text variant="titleMedium" style={styles.recommendedText}>
                {result.recommendedOptionKey
                  ? t(result.recommendedOptionKey)
                  : result.recommendedOption}
              </Text>
              {cuIUCD?.decision === "RECOMMENDED" && (
                <Text variant="bodySmall" style={styles.recommendedSummary}>
                  {t("ecp.results.copperIUCDSummary")}
                </Text>
              )}
            </Card.Content>
          </Card>
        </View>
      )}

      {result.noRecommendationKey && (
        <View style={[styles.warningBox, styles.warningBoxDefault]}>
          <Text variant="titleSmall" style={styles.noRecommendationTitle}>
            {t("ecp.results.noRecommendation")}
          </Text>
          <Text variant="bodySmall" style={styles.warningText}>
            {t(result.noRecommendationKey)}
          </Text>
        </View>
      )}

      {/* Alternative options */}
      {result.alternativeOptions.length > 0 && (
        <View style={styles.section}>
          <Text variant="titleSmall" style={styles.sectionTitle}>
            {t("ecp.results.alternativeOptions")}
          </Text>
          {result.alternativeOptionsKeys.map((key, i) => (
            <View key={i} style={styles.altItem}>
              <Text variant="bodyMedium">• {t(key)}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Per-method MEC display */}
      <View style={styles.section}>
        <Text variant="titleSmall" style={styles.sectionTitle}>
          {t("ecp.results.mecByMethod")}
        </Text>
        {cuIUCD && <CuIUCDCard cuIUCD={cuIUCD} t={t} />}
        {result.lng && (
          <View style={styles.methodSpacer}>
            <MethodResultCard methodResult={result.lng} t={t} />
          </View>
        )}
        {result.upa && (
          <View style={styles.methodSpacer}>
            <MethodResultCard methodResult={result.upa} t={t} />
          </View>
        )}
        {result.coc && (
          <View style={styles.methodSpacer}>
            <MethodResultCard methodResult={result.coc} t={t} />
          </View>
        )}
      </View>

      {/* Warnings */}
      {result.warnings.length > 0 && (
        <>
          <Divider style={styles.divider} />
          <View style={styles.warningsSection}>
            <Text variant="titleMedium" style={styles.warningsTitle}>
              {t("ecp.results.warnings")}
            </Text>
            {result.warnings.map((w) => (
              <View
                key={w.id}
                style={[
                  styles.warningBox,
                  w.type === "reminder" ? styles.reminderBox : styles.warningBoxDefault,
                ]}
              >
                <Text variant="bodySmall" style={styles.warningText}>
                  {t(w.messageKey)}
                </Text>
              </View>
            ))}
          </View>
        </>
      )}

      {mayInsert && (
        <>
          <BulletSection
            title={t("ecp.cuIUCD.checksTitle")}
            items={CU_IUCD_CHECKS.map((key) => t(`ecp.cuIUCD.checks.${key}`))}
          />
          <BulletSection
            title={t("ecp.cuIUCD.counsellingTitle")}
            items={CU_IUCD_COUNSELLING.map((key) => t(`ecp.cuIUCD.counselling.${key}`))}
          />
        </>
      )}

      {/* Dose instructions */}
      {pillsInWindow && (
        <View style={styles.section}>
          <Text variant="titleSmall" style={styles.sectionTitle}>
            {t("ecp.results.doseInstructions")}
          </Text>
          <View style={styles.doseBox}>
            <Text variant="bodySmall" style={styles.doseItem}>
              <Text variant="labelMedium">LNG: </Text>
              {t(result.doseInstructions.lngKey)}
            </Text>
            <Text variant="bodySmall" style={styles.doseItem}>
              <Text variant="labelMedium">UPA: </Text>
              {t(result.doseInstructions.upaKey)}
            </Text>
            <Text variant="bodySmall" style={styles.doseItem}>
              <Text variant="labelMedium">COC (Yuzpe): </Text>
              {t(result.doseInstructions.cocKey)}
            </Text>
          </View>
        </View>
      )}

      {/* Clinical reminders */}
      <View style={styles.remindersSection}>
        <Text variant="titleSmall" style={styles.sectionTitle}>
          {t("ecp.results.clinicalReminders")}
        </Text>
        {result.clinicalRemindersKeys.map((key, i) => (
          <View key={i} style={styles.reminderItem}>
            <Text variant="bodySmall">• {t(key)}</Text>
          </View>
        ))}
      </View>

      {(onGoBack || onStartOver) && (
        <View style={styles.buttonSection}>
          {onGoBack && (
            <Button
              mode="outlined"
              onPress={onGoBack}
              icon="arrow-left"
              style={styles.goBackButton}
              labelStyle={styles.buttonLabel}
            >
              {t("ecp.results.goBack")}
            </Button>
          )}
          {onStartOver && (
            <Button
              mode="outlined"
              onPress={onStartOver}
              icon="refresh"
              style={styles.startOverButton}
              labelStyle={styles.buttonLabel}
            >
              {t("common.startOver")}
            </Button>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  content: {
    padding: 16,
    paddingBottom: 80,
  },
  mainTitle: {
    fontWeight: theme.typography.fontWeight.bold,
    marginBottom: 8,
    fontSize: 20,
    color: theme.colors.textPrimary,
  },
  subtitle: {
    color: theme.colors.textSecondary,
    marginBottom: 20,
    fontSize: 13,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontWeight: "600",
    marginBottom: 8,
    color: theme.colors.textSecondary,
    fontSize: 12,
    textTransform: "uppercase",
  },
  recommendedCard: {
    backgroundColor: "#EDE9FE",
    borderColor: "#6D28D9",
    borderWidth: 1.5,
    borderRadius: 12,
  },
  recommendedText: {
    fontWeight: "600",
    color: "#6D28D9",
  },
  recommendedSummary: {
    marginTop: 6,
    lineHeight: 20,
    color: theme.colors.textPrimary,
  },
  noRecommendationTitle: {
    ...theme.fonts.bold,
    marginBottom: 4,
    color: "#78350F",
  },
  conditionItem: {
    ...theme.fonts.medium,
    marginTop: 6,
    lineHeight: 20,
    color: theme.colors.textPrimary,
  },
  altItem: {
    marginBottom: 4,
  },
  methodCard: {
    marginBottom: 8,
    borderRadius: 12,
    elevation: 0,
    shadowOpacity: 0,
    borderLeftWidth: 4,
    backgroundColor: "#FFFFFF",
  },
  methodSpacer: {
    marginTop: 8,
  },
  cardContent: {
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  methodHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  methodName: {
    fontWeight: theme.typography.fontWeight.semiBold,
    fontSize: 15,
    flex: 1,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    fontWeight: theme.typography.fontWeight.bold,
    fontSize: 12,
  },
  eligibility: {
    color: theme.colors.textSecondary,
    fontSize: 12,
  },
  divider: {
    marginVertical: 20,
  },
  warningsSection: {
    marginBottom: 20,
  },
  warningsTitle: {
    fontWeight: theme.typography.fontWeight.bold,
    marginBottom: 12,
    fontSize: 16,
  },
  warningBox: {
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 4,
  },
  warningBoxDefault: {
    backgroundColor: "#FEF3C7",
    borderLeftColor: "#F59E0B",
  },
  reminderBox: {
    backgroundColor: "#DBEAFE",
    borderLeftColor: "#3B82F6",
  },
  warningText: {
    color: "#78350F",
    lineHeight: 20,
    fontSize: 13,
  },
  doseBox: {
    backgroundColor: "#F9FAFB",
    padding: 14,
    borderRadius: 10,
  },
  doseItem: {
    marginBottom: 8,
    lineHeight: 20,
  },
  remindersSection: {
    marginBottom: 24,
  },
  reminderItem: {
    marginBottom: 4,
  },
  notApplicableSection: {
    padding: 24,
    alignItems: "center",
  },
  notApplicableTitle: {
    fontWeight: theme.typography.fontWeight.bold,
    marginBottom: 16,
    fontSize: 18,
    textAlign: "center",
  },
  notApplicableMessage: {
    color: theme.colors.textSecondary,
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 24,
  },
  buttonSection: {
    marginTop: 8,
    flexDirection: "row",
    gap: 12,
  },
  goBackButton: {
    flex: 1,
    borderRadius: 10,
    borderColor: "#6D28D9",
  },
  startOverButton: {
    flex: 1,
    borderRadius: 10,
    borderColor: "#D1D5DB",
  },
  buttonLabel: {
    fontSize: 14,
    fontWeight: "600",
  },
});
