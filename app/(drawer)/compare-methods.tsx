import React, { useRef, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Button } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import MethodDropdown from '../../src/components/MethodDropdown';
import ComparisonFieldsCheckbox from '../../src/components/ComparisonFieldsCheckbox';
import SequentialComparisonView from '../../src/components/SequentialComparisonView';
import type { FocusHandle } from '../../src/types/focus';
import { formStyles } from '../../src/utils/formStyles';
import { theme } from '../../src/utils/theme';
import { ComparisonField, COMPARISON_FIELDS } from '../../src/services/methodDetailsService';

// Initialize with all fields selected by default
const getAllComparisonFields = (): ComparisonField[] => {
  return COMPARISON_FIELDS.map(field => field.key);
};

export default function CompareMethodsPage() {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const [firstMethodKey, setFirstMethodKey] = useState<string | null>(null);
  const [secondMethodKey, setSecondMethodKey] = useState<string | null>(null);
  const [selectedFields, setSelectedFields] = useState<ComparisonField[]>(getAllComparisonFields());
  const secondMethodRef = useRef<FocusHandle>(null);
  const [isComparing, setIsComparing] = useState(false);
  const [currentFieldIndex, setCurrentFieldIndex] = useState(0);

  const handleToggleField = (field: ComparisonField) => {
    setSelectedFields(prev =>
      prev.includes(field)
        ? prev.filter(f => f !== field)
        : [...prev, field]
    );
  };

  const handleFirstMethodSelect = (methodKey: string) => {
    setFirstMethodKey(methodKey);
    if (!secondMethodKey) secondMethodRef.current?.focus();
  };

  const canCompare = firstMethodKey && secondMethodKey && selectedFields.length > 0;

  const handleCompare = () => {
    if (canCompare) {
      setIsComparing(true);
      setCurrentFieldIndex(0);
    }
  };

  const handleNext = () => {
    if (currentFieldIndex < selectedFields.length - 1) {
      setCurrentFieldIndex(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentFieldIndex > 0) {
      setCurrentFieldIndex(prev => prev - 1);
    }
  };

  const handleBackToSelection = () => {
    setIsComparing(false);
    setCurrentFieldIndex(0);
  };

  // Show sequential comparison view when comparing
  if (isComparing && firstMethodKey && secondMethodKey) {
    return (
      <SequentialComparisonView
        firstMethodKey={firstMethodKey}
        secondMethodKey={secondMethodKey}
        selectedFields={selectedFields}
        currentFieldIndex={currentFieldIndex}
        onPrevious={handlePrevious}
        onNext={handleNext}
        onBackToSelection={handleBackToSelection}
      />
    );
  }

  // Show selection UI
  return (
    <ScrollView 
      style={styles.container} 
      contentContainerStyle={{ paddingBottom: Math.max(40, insets.bottom + 40) }}
      showsVerticalScrollIndicator={false}
    >
      <View style={formStyles.column}>
        {/* Header */}
        <Card mode="contained" style={styles.headerCard}>
          <Card.Content>
            <View style={styles.headerIconContainer}>
              <Text style={styles.headerIcon}>⚖️</Text>
            </View>
            <Text style={styles.title}>
              {t("compare.title")}
            </Text>
            <Text variant="bodyMedium" style={styles.subtitle}>
              {t("compare.subtitle")}
            </Text>
          </Card.Content>
        </Card>

        {/* Method Selection */}
        <Card mode="contained" style={styles.selectionCard}>
          <Card.Content>
            <MethodDropdown
              label={t("compare.firstMethod")}
              selectedMethodKey={firstMethodKey}
              onSelect={handleFirstMethodSelect}
              excludeMethodKey={secondMethodKey}
            />

            <MethodDropdown
              ref={secondMethodRef}
              label={t("compare.secondMethod")}
              selectedMethodKey={secondMethodKey}
              onSelect={setSecondMethodKey}
              excludeMethodKey={firstMethodKey}
            />
          </Card.Content>
        </Card>

        {/* Comparison Fields Selection */}
        <Card mode="contained" style={styles.fieldsCard}>
          <Card.Content>
            <ComparisonFieldsCheckbox
              selectedFields={selectedFields}
              onToggleField={handleToggleField}
            />
          </Card.Content>
        </Card>

        {/* Compare Button */}
        <Card mode="contained" style={styles.buttonCard}>
          <Card.Content>
            <Button
              mode="contained"
              style={styles.compareButton}
              labelStyle={styles.compareButtonLabel}
              disabled={!canCompare}
              onPress={handleCompare}
            >
              {t("compare.compareButton")}
            </Button>
          </Card.Content>
        </Card>
      </View>
    </ScrollView>
  );
}

const card = {
    marginHorizontal: 16,
    marginBottom: 12,
    backgroundColor: theme.colors.backgroundSecondary,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.formBackground,
  },
  headerCard: {
    ...card,
    marginTop: 16,
  },
  headerIconContainer: {
    alignItems: 'center',
    marginBottom: 8,
  },
  headerIcon: {
    fontSize: 40,
    lineHeight: 48,
  },
  title: {
    ...theme.fonts.bold,
    textAlign: 'center',
    fontSize: 22,
    lineHeight: 30,
    marginBottom: 8,
    color: theme.colors.textPrimary,
  },
  subtitle: {
    textAlign: 'center',
    color: theme.colors.textSecondary,
    lineHeight: 22,
  },
  selectionCard: card,
  fieldsCard: card,
  buttonCard: card,
  compareButton: {
    borderRadius: theme.borderRadius.md,
  },
  compareButtonLabel: {
    ...theme.fonts.semiBold,
    fontSize: 16,
    lineHeight: 24,
    paddingVertical: 4,
  },
});
