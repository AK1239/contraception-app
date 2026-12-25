import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CalendarPicker } from './shared/CalendarPicker';
import { CalendarResult, getDayOfCycle } from '../utils/fertilePeriodCalculator';

interface FertilePeriodCalendarProps {
  onDateSelect: (date: Date) => void;
  calendarResult?: CalendarResult;
}

export default function FertilePeriodCalendar({ onDateSelect, calendarResult }: FertilePeriodCalendarProps) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    // Don't call onDateSelect immediately - wait for user confirmation
  };

  const handleConfirm = () => {
    if (selectedDate) {
      onDateSelect(selectedDate);
    }
  };

  const formatSelectedDate = (date: Date): string => {
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return date.toLocaleDateString('en-US', options);
  };

  const isDateInRange = (date: Date, startDate: Date, endDate: Date) => {
    return date >= startDate && date <= endDate;
  };

  const getDayStyle = (date: Date) => {
    if (!calendarResult) return {};
    if (isDateInRange(date, calendarResult.fertileStartDate, calendarResult.fertileEndDate)) {
      return { cell: styles.fertileDate, text: styles.fertileDateText };
    }
    if (isDateInRange(date, calendarResult.safeStartDate, calendarResult.safeEndDate)) {
      return { cell: styles.safeDate, text: styles.safeDateText };
    }
    return {};
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.headerIcon}>
          <Ionicons name="calendar" size={32} color="#6D28D9" />
        </View>
        
        <Text style={styles.title}>Select Your Last Period Date</Text>
        <Text style={styles.subtitle}>
          When was the first day of your last menstrual period?
        </Text>
        
        <View style={styles.calendarContainer}>
          <CalendarPicker
            value={selectedDate ?? undefined}
            // A last period can't be in the future; results do show upcoming days
            maxDate={calendarResult ? undefined : new Date()}
            onSelect={handleDateSelect}
            getDayStyle={getDayStyle}
            getDayCaption={(date) =>
              calendarResult && String(getDayOfCycle(date, calendarResult.lastPeriodDate))
            }
          />
        </View>

        {calendarResult && (
          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendColor, styles.safeColor]} />
              <Text style={styles.legendText}>Safe days</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendColor, styles.fertileColor]} />
              <Text style={styles.legendText}>Fertile days</Text>
            </View>
          </View>
        )}

        {selectedDate && (
          <View style={styles.confirmationSection}>
            <View style={styles.selectedDateContainer}>
              <Ionicons name="calendar-outline" size={20} color="#6D28D9" />
              <View style={styles.selectedDateTextContainer}>
                <Text style={styles.selectedDateLabel}>Selected date:</Text>
                <Text style={styles.selectedDateValue}>
                  {formatSelectedDate(selectedDate)}
                </Text>
              </View>
            </View>
            
            <TouchableOpacity 
              style={styles.confirmButton}
              onPress={handleConfirm}
            >
              <Text style={styles.confirmButtonText}>Confirm & Continue</Text>
              <Ionicons name="arrow-forward" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  headerIcon: {
    alignSelf: 'center',
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#F3E8FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 8,
    fontFamily: 'PlusJakartaSans_700Bold',
  },
  subtitle: {
    fontSize: 15,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 22,
    fontFamily: 'PlusJakartaSans_400Regular',
  },
  calendarContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  safeDate: {
    backgroundColor: '#D1FAE5',
  },
  safeDateText: {
    color: '#065F46',
    fontWeight: 'bold',
  },
  fertileDate: {
    backgroundColor: '#FEE2E2',
  },
  fertileDateText: {
    color: '#991B1B',
    fontWeight: 'bold',
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
    gap: 24,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  legendColor: {
    width: 20,
    height: 20,
    borderRadius: 6,
  },
  safeColor: {
    backgroundColor: '#D1FAE5',
  },
  fertileColor: {
    backgroundColor: '#FEE2E2',
  },
  legendText: {
    fontSize: 13,
    color: '#374151',
    fontFamily: 'PlusJakartaSans_500Medium',
  },
  confirmationSection: {
    marginTop: 24,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  selectedDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3E8FF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    gap: 12,
  },
  selectedDateTextContainer: {
    flex: 1,
  },
  selectedDateLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
    fontFamily: 'PlusJakartaSans_500Medium',
  },
  selectedDateValue: {
    fontSize: 15,
    color: '#6D28D9',
    fontWeight: '600',
    fontFamily: 'PlusJakartaSans_600SemiBold',
  },
  confirmButton: {
    backgroundColor: '#6D28D9',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    gap: 8,
    shadowColor: '#6D28D9',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    fontFamily: 'PlusJakartaSans_700Bold',
  },
});
