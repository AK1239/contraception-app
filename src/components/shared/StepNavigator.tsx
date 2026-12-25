import React from "react";
import { StyleSheet, View } from "react-native";
import { Button, ProgressBar, Text } from "react-native-paper";
import { useDesktopLayout } from "../../hooks/useDesktopLayout";
import { formStyles } from "../../utils/formStyles";
import { theme } from "../../utils/theme";

interface StepNavigatorProps {
  /** e.g. "Step 2 of 8" */
  progressLabel?: string;
  /** Extra text at the end of the progress row */
  progressDetail?: string;
  /** 0 to 1; the progress bar is hidden when omitted */
  progress?: number;
  nextLabel: string;
  onNext: () => void;
  nextDisabled?: boolean;
  nextIcon?: string;
  /** Omit on screens with nothing to go back to */
  previousLabel?: string;
  onPrevious?: () => void;
  previousDisabled?: boolean;
  loading?: boolean;
}

/** Footer with progress and Previous/Next, shared by every multi-step form. */
export function StepNavigator({
  progressLabel,
  progressDetail,
  progress,
  nextLabel,
  onNext,
  nextDisabled = false,
  nextIcon,
  previousLabel,
  onPrevious,
  previousDisabled = false,
  loading = false,
}: StepNavigatorProps) {
  const isDesktop = useDesktopLayout();

  return (
    <View style={[styles.container, isDesktop && styles.containerDesktop]}>
      <View style={formStyles.column}>
        {progress !== undefined && (
          <View style={styles.progressSection}>
            <View style={styles.progressRow}>
              <Text style={styles.progressText}>{progressLabel}</Text>
              {progressDetail && <Text style={styles.progressDetail}>{progressDetail}</Text>}
            </View>
            <ProgressBar
              progress={progress}
              color={theme.colors.primary}
              style={styles.progressBar}
            />
          </View>
        )}
        <View style={styles.buttons}>
          {previousLabel && onPrevious && (
            <Button
              mode="outlined"
              onPress={onPrevious}
              disabled={previousDisabled || loading}
              style={styles.button}
              contentStyle={styles.buttonContent}
              labelStyle={styles.buttonLabel}
            >
              {previousLabel}
            </Button>
          )}
          <Button
            mode="contained"
            onPress={onNext}
            loading={loading}
            disabled={nextDisabled || loading}
            icon={nextIcon}
            style={[styles.button, styles.buttonNext]}
            contentStyle={[styles.buttonContent, nextIcon ? styles.iconAfterLabel : undefined]}
            labelStyle={styles.buttonLabel}
          >
            {nextLabel}
          </Button>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 24,
    backgroundColor: theme.colors.backgroundSecondary,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  containerDesktop: {
    paddingHorizontal: 32,
  },
  progressSection: {
    marginBottom: 14,
  },
  progressRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 8,
  },
  progressText: {
    ...theme.fonts.semiBold,
    flexShrink: 1,
    fontSize: 13,
    color: "#374151",
  },
  progressDetail: {
    ...theme.fonts.regular,
    fontSize: 13,
    color: theme.colors.textSecondary,
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.border,
  },
  buttons: {
    flexDirection: "row",
    gap: 12,
  },
  button: {
    flex: 1,
    borderRadius: theme.borderRadius.md,
    borderColor: theme.colors.borderStrong,
  },
  buttonNext: {
    elevation: 0,
  },
  buttonContent: {
    minHeight: 48,
  },
  iconAfterLabel: {
    flexDirection: "row-reverse",
  },
  buttonLabel: {
    ...theme.fonts.semiBold,
    fontSize: 15,
  },
});
