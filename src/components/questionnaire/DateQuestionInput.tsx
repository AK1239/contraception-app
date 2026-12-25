import React, { useImperativeHandle, useState } from "react";
import { View, StyleSheet, Platform } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { DateField } from "./DateField";
import { theme } from "../../utils/theme";
import type { DateQuestionInputProps } from "./DateQuestionInput.types";

export type { DateQuestionInputProps } from "./DateQuestionInput.types";

/** Native date question: opens the platform's own calendar. */
export function DateQuestionInput({
  value,
  onValueChange,
  minDate,
  maxDate,
  placeholder,
  accessibilityLabel,
  error,
  ref,
}: DateQuestionInputProps) {
  const [open, setOpen] = useState(false);

  useImperativeHandle(ref, () => ({ focus: () => setOpen(true) }), []);

  return (
    <View style={styles.container}>
      <DateField
        value={value}
        expanded={open}
        // iOS shows the calendar inline, so the field also closes it
        onPress={() => setOpen((isOpen) => !isOpen)}
        placeholder={placeholder}
        accessibilityLabel={accessibilityLabel}
        error={error}
      />

      {open && (
        <DateTimePicker
          value={value ?? new Date()}
          mode="date"
          display={Platform.OS === "ios" ? "inline" : "calendar"}
          maximumDate={maxDate}
          minimumDate={minDate}
          themeVariant="light"
          accentColor={theme.colors.primary}
          textColor="#1F2937"
          onChange={(event, selectedDate) => {
            setOpen(false);
            // Cancelling on Android still passes the initial date, so check the event
            if (event.type === "set" && selectedDate) {
              onValueChange(selectedDate);
            }
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    gap: 8,
  },
});
