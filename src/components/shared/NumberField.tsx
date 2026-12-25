import React, { useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import type { StyleProp, TextInput as NativeTextInput, TextStyle } from "react-native";
import { TextInput } from "react-native-paper";
import type { FocusHandle } from "../../types/focus";
import {
  isNumericEntryComplete,
  parseNumericText,
  sanitizeNumericText,
  unitAllowsDecimal,
} from "../../utils/numericInput";
import { theme } from "../../utils/theme";

/** Why an entry counted as finished: Enter was pressed, or it reached full length. */
export type CompletionReason = "enter" | "length";

/** Pause before leaving a full field, so an extra digit still lands here and is validated. */
const LENGTH_COMPLETE_DELAY = 400;
/** With a hard maxLength no extra digit can follow, so move on almost at once. */
const MAX_LENGTH_COMPLETE_DELAY = 80;

interface NumberFieldProps {
  value: number | undefined;
  onValueChange: (value: number | undefined) => void;
  onComplete?: (reason: CompletionReason) => void;
  label?: string;
  placeholder?: string;
  unit?: string;
  min?: number;
  max?: number;
  maxLength?: number;
  error?: boolean;
  accessibilityLabel?: string;
  style?: StyleProp<TextStyle>;
  ref?: React.Ref<FocusHandle>;
}

/** The number input used by every form. */
export function NumberField({
  value,
  onValueChange,
  onComplete,
  label,
  placeholder,
  unit,
  min,
  max,
  maxLength,
  error = false,
  accessibilityLabel,
  style,
  ref,
}: NumberFieldProps) {
  const inputRef = useRef<NativeTextInput>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  // Keeps partial entries such as "11." that a number can't represent
  const [draft, setDraft] = useState("");
  const text = parseNumericText(draft) === value ? draft : String(value ?? "");

  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  });

  const cancelPending = useCallback(() => clearTimeout(timer.current), []);
  useEffect(() => cancelPending, [cancelPending]);

  useImperativeHandle(ref, () => ({ focus: () => inputRef.current?.focus() }), []);

  const handleChange = (input: string) => {
    const next = sanitizeNumericText(input);
    const isTyping = next.length > text.length;
    setDraft(next);
    onValueChange(parseNumericText(next));

    cancelPending();
    const allowDecimal = unitAllowsDecimal(unit);
    if (isTyping && isNumericEntryComplete(next, { min, max, allowDecimal })) {
      timer.current = setTimeout(
        () => onCompleteRef.current?.("length"),
        maxLength ? MAX_LENGTH_COMPLETE_DELAY : LENGTH_COMPLETE_DELAY
      );
    }
  };

  return (
    <TextInput
      ref={inputRef}
      mode="outlined"
      label={label}
      placeholder={placeholder}
      value={text}
      onChangeText={handleChange}
      onBlur={cancelPending}
      onSubmitEditing={() => {
        cancelPending();
        if (text !== "") onComplete?.("enter");
      }}
      keyboardType="decimal-pad"
      returnKeyType="next"
      maxLength={maxLength}
      error={error}
      accessibilityLabel={accessibilityLabel ?? label}
      right={unit ? <TextInput.Affix text={unit} textStyle={styles.unit} /> : undefined}
      outlineStyle={styles.outline}
      contentStyle={styles.content}
      placeholderTextColor={theme.colors.textTertiary}
      style={[styles.input, style]}
    />
  );
}

const styles = {
  input: { backgroundColor: theme.colors.backgroundSecondary, fontSize: 16 },
  outline: { borderRadius: theme.borderRadius.md },
  content: { ...theme.fonts.medium },
  unit: { ...theme.fonts.regular, fontSize: 14, color: theme.colors.textSecondary },
} as const;
