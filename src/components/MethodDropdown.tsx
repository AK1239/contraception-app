import React, { useImperativeHandle, useMemo, useRef, useState } from 'react';
import { FlatList, Modal, Platform, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text, Chip, Searchbar } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { ContraceptiveMethodData } from '../utils/contraceptiveMethodsData';
import { useTranslatedMethodData } from '../hooks/useTranslatedMethodData';
import { useDesktopLayout } from '../hooks/useDesktopLayout';
import type { FocusHandle } from '../types/focus';
import { webTransition, type InteractiveState } from '../utils/formStyles';
import { getCategoryColor, theme } from '../utils/theme';

/** The list's closing animation puts focus back on its own field; wait for that. */
const MODAL_CLOSE_DURATION = 350;

interface MethodDropdownProps {
  label: string;
  selectedMethodKey: string | null;
  onSelect: (methodKey: string) => void;
  excludeMethodKey?: string | null;
  ref?: React.Ref<FocusHandle>;
}

export default function MethodDropdown({
  label,
  selectedMethodKey,
  onSelect,
  excludeMethodKey,
  ref,
}: MethodDropdownProps) {
  const isDesktop = useDesktopLayout();
  const { height } = useWindowDimensions();
  const fieldRef = useRef<View>(null);
  const { t } = useTranslation();
  const { translatedMethodsData } = useTranslatedMethodData();
  const [visible, setVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  useImperativeHandle(
    ref,
    () => ({
      focus: () => {
        if (Platform.OS !== 'web') return;
        setTimeout(
          () => (fieldRef.current as unknown as HTMLElement | null)?.focus(),
          MODAL_CLOSE_DURATION
        );
      },
    }),
    []
  );

  const availableMethods = translatedMethodsData.filter(
    method => method.id !== excludeMethodKey
  );

  // Filter methods based on search query
  const filteredMethods = useMemo(() => {
    if (!searchQuery.trim()) {
      return availableMethods;
    }
    const query = searchQuery.toLowerCase();
    return availableMethods.filter((method) => 
      method.name.toLowerCase().includes(query) ||
      method.shortName?.toLowerCase().includes(query) ||
      method.description.toLowerCase().includes(query) ||
      method.category.toLowerCase().includes(query)
    );
  }, [searchQuery, availableMethods]);
  
  const selectedMethod = translatedMethodsData.find(m => m.id === selectedMethodKey);


  const handleSelect = (methodKey: string) => {
    onSelect(methodKey);
    setVisible(false);
    setSearchQuery('');
  };

  const handleClose = () => {
    setVisible(false);
    setSearchQuery('');
  };

  const renderMethodItem = ({ item }: { item: ContraceptiveMethodData }) => (
    <Pressable
      style={({ hovered, pressed }: InteractiveState) => [
        styles.methodItem,
        { backgroundColor: getCategoryColor(item.category) },
        (hovered || pressed) && styles.methodItemHovered,
        selectedMethodKey === item.id && styles.selectedMethodItem,
      ]}
      onPress={() => handleSelect(item.id)}
      accessibilityRole="button"
    >
      <View style={styles.methodItemContent}>
        <View style={styles.methodItemText}>
          <Text variant="titleMedium" style={styles.methodName}>
            {item.name}
          </Text>
          {item.shortName && (
            <Text variant="bodySmall" style={styles.methodShortName}>
              {item.shortName}
            </Text>
          )}
          {item.description && (
            <Text variant="bodySmall" style={styles.methodDescription} numberOfLines={2}>
              {item.description}
            </Text>
          )}
        </View>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <Text variant="labelLarge" style={styles.label}>
        {label}
      </Text>
      <Pressable
        ref={fieldRef}
        onPress={() => setVisible(true)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${selectedMethod?.name ?? t("compare.selectMethod")}`}
        style={({ hovered, pressed }: InteractiveState) => [
          styles.dropdown,
          (hovered || pressed) && styles.dropdownHovered,
          (isFocused || visible) && styles.dropdownActive,
        ]}
      >
        <View style={styles.dropdownContent}>
          {selectedMethod ? (
            <View style={styles.selectedContent}>
              <View style={styles.selectedText}>
                <Text 
                  variant="bodyLarge" 
                  style={styles.selectedMethodName}
                  numberOfLines={1}
                  ellipsizeMode="tail"
                >
                  {selectedMethod.name}
                </Text>
                {selectedMethod.shortName && (
                  <Text 
                    variant="bodySmall" 
                    style={styles.selectedMethodShort}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                  >
                    {selectedMethod.shortName}
                  </Text>
                )}
              </View>
              <Chip
                mode="flat"
                style={[
                  styles.categoryChip,
                  { backgroundColor: getCategoryColor(selectedMethod.category) },
                ]}
                textStyle={styles.chipText}
                compact={false}
              >
                {selectedMethod.category}
              </Chip>
            </View>
          ) : (
            <Text variant="bodyMedium" style={styles.placeholder}>
              {t("compare.selectMethod")}
            </Text>
          )}
          <Ionicons name="chevron-down" size={18} color={theme.colors.primary} />
        </View>
      </Pressable>

      <Modal
        visible={visible}
        transparent
        animationType={isDesktop ? 'fade' : 'slide'}
        onRequestClose={handleClose}
      >
        <View style={[styles.modalOverlay, isDesktop && styles.modalOverlayDesktop]}>
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={handleClose}
            tabIndex={-1}
            accessibilityLabel={t("form.close")}
          />
          <View
            style={[
              styles.modalContent,
              { height: height * 0.8 },
              isDesktop && styles.modalContentDesktop,
            ]}
          >
            <View style={styles.modalHeader}>
              <Text variant="titleLarge" style={styles.modalTitle}>
                {label}
              </Text>
              <Pressable
                onPress={handleClose}
                accessibilityRole="button"
                accessibilityLabel={t("form.close")}
                style={({ hovered, pressed }: InteractiveState) => [
                  styles.closeButton,
                  (hovered || pressed) && styles.closeButtonHovered,
                ]}
              >
                <Ionicons name="close" size={18} color={theme.colors.textSecondary} />
              </Pressable>
            </View>
            <View style={styles.searchContainer}>
              <Searchbar
                placeholder={t("compare.searchPlaceholder")}
                onChangeText={setSearchQuery}
                value={searchQuery}
                style={styles.searchBar}
                inputStyle={styles.searchInput}
                iconColor="#6B7280"
                clearIcon="close"
              />
            </View>
            <FlatList
              data={filteredMethods}
              keyExtractor={(item) => item.id}
              renderItem={renderMethodItem}
              style={styles.methodsList}
              contentContainerStyle={styles.methodsListContent}
              showsVerticalScrollIndicator={true}
              ListEmptyComponent={
                <View style={styles.emptyContainer}>
                  <Text variant="bodyMedium" style={styles.emptyText}>
                    {searchQuery ? t("compare.noMethodsFound") : t("compare.noMethodsAvailable")}
                  </Text>
                </View>
              }
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  label: {
    marginBottom: 8,
    ...theme.fonts.semiBold,
    fontSize: 15,
    color: theme.colors.textPrimary,
  },
  dropdown: {
    ...webTransition,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.borderStrong,
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 56,
    justifyContent: 'center',
  },
  dropdownHovered: {
    borderColor: theme.colors.primaryBorder,
  },
  dropdownActive: {
    borderColor: theme.colors.primary,
  },
  dropdownContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    width: '100%',
  },
  selectedContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    minWidth: 0,
  },
  selectedText: {
    flex: 1,
    flexShrink: 1,
    minWidth: 0,
    marginRight: 8,
  },
  selectedMethodName: {
    ...theme.fonts.semiBold,
    color: '#111827',
    marginBottom: 2,
  },
  selectedMethodShort: {
    color: '#6B7280',
  },
  categoryChip: {
    height: 28,
    minHeight: 28,
    flexShrink: 0,
    alignSelf: 'center',
  },
  chipText: {
    fontSize: 11,
    textTransform: 'capitalize',
    fontWeight: '500',
    lineHeight: 15,
    includeFontPadding: false,
  },
  placeholder: {
    color: '#9CA3AF',
    flex: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(17, 24, 39, 0.45)',
    justifyContent: 'flex-end',
  },
  modalOverlayDesktop: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
  modalContentDesktop: {
    width: '100%',
    maxWidth: 560,
    maxHeight: 640,
    borderRadius: theme.borderRadius.lg,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    flexShrink: 0,
  },
  modalTitle: {
    ...theme.fonts.bold,
    color: '#111827',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonHovered: {
    backgroundColor: theme.colors.border,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    flexShrink: 0,
  },
  searchBar: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    elevation: 0,
  },
  searchInput: {
    fontSize: 14,
  },
  methodsList: {
    flex: 1,
    flexGrow: 1,
  },
  methodsListContent: {
    padding: 16,
    paddingBottom: 32,
  },
  methodItem: {
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    ...webTransition,
  },
  methodItemHovered: {
    borderColor: theme.colors.primaryBorder,
  },
  selectedMethodItem: {
    borderColor: theme.colors.primary,
  },
  methodItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  methodItemText: {
    flex: 1,
  },
  methodName: {
    ...theme.fonts.semiBold,
    color: '#111827',
    marginBottom: 4,
  },
  methodShortName: {
    color: '#6B7280',
    marginTop: 2,
  },
  methodDescription: {
    color: '#6B7280',
    fontSize: 12,
    marginTop: 4,
    lineHeight: 16,
  },
  emptyContainer: {
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    color: '#9CA3AF',
    textAlign: 'center',
  },
});

