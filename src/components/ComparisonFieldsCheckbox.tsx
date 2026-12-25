import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { OptionList } from './questionnaire/OptionList';
import { theme } from '../utils/theme';
import { COMPARISON_FIELDS, ComparisonField } from '../services/methodDetailsService';

const FIELD_KEYS: Record<ComparisonField, string> = {
  description: "compare.fieldDescription",
  efficacy: "compare.fieldEfficacy",
  advantages: "compare.fieldAdvantages",
  disadvantages: "compare.fieldDisadvantages",
  howToUse: "compare.fieldHowToUse",
  timeToWork: "compare.fieldTimeToWork",
  sideNotes: "compare.fieldSideNotes",
  commonErrors: "compare.fieldCommonErrors",
};

interface ComparisonFieldsCheckboxProps {
  selectedFields: ComparisonField[];
  onToggleField: (field: ComparisonField) => void;
}

export default function ComparisonFieldsCheckbox({
  selectedFields,
  onToggleField,
}: ComparisonFieldsCheckboxProps) {
  const { t } = useTranslation();
  return (
    <View>
      <Text style={styles.label}>{t("compare.whatToCompare")}</Text>
      <OptionList
        multiple
        options={COMPARISON_FIELDS.map((field) => ({
          value: field.key,
          label: t(FIELD_KEYS[field.key]),
        }))}
        selected={selectedFields}
        onPress={(field) => onToggleField(field as ComparisonField)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    ...theme.fonts.semiBold,
    fontSize: 15,
    marginBottom: 12,
    color: theme.colors.textPrimary,
  },
});
