import React, { useCallback, useImperativeHandle, useRef, useState } from "react";
import { Modal, Pressable, StyleSheet, View, useWindowDimensions } from "react-native";
import { useTranslation } from "react-i18next";
import { CalendarPicker, CALENDAR_HEIGHT } from "../shared/CalendarPicker";
import { DateField } from "./DateField";
import { fromInputDateString, toInputDateString } from "../../utils/dateInput";
import { theme } from "../../utils/theme";
import type { DateQuestionInputProps } from "./DateQuestionInput.types";

export type { DateQuestionInputProps } from "./DateQuestionInput.types";

const POPOVER_WIDTH = 328;
const POPOVER_PADDING = 16;
const POPOVER_HEIGHT = CALENDAR_HEIGHT + POPOVER_PADDING * 2;
const GAP = 8;
/** Below this width the calendar is centred like a dialog instead of anchored. */
const ANCHOR_MIN_WIDTH = 600;

/** Web date question: a field that pops out the app's calendar. */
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
  const { t } = useTranslation();
  const { width, height } = useWindowDimensions();
  const fieldRef = useRef<View>(null);
  const [anchor, setAnchor] = useState<DOMRect | null>(null);
  // Closing returns focus to the field, which must not open the calendar again
  const ignoreNextFocus = useRef(false);

  const open = useCallback(() => {
    const element = fieldRef.current as unknown as HTMLElement | null;
    if (element) setAnchor(element.getBoundingClientRect());
  }, []);

  const close = () => setAnchor(null);

  // The modal can't restore focus itself because the calendar takes it on mount.
  // This runs once the modal's focus trap is gone.
  const returnFocus = () => {
    ignoreNextFocus.current = true;
    (fieldRef.current as unknown as HTMLElement | null)?.focus({ preventScroll: true });
  };

  useImperativeHandle(
    ref,
    () => ({
      focus: () => {
        (fieldRef.current as unknown as HTMLElement | null)?.focus({ preventScroll: true });
        open();
      },
    }),
    [open]
  );

  const isAnchored = width >= ANCHOR_MIN_WIDTH;
  let position = {};
  if (anchor && isAnchored) {
    const below = anchor.bottom + GAP;
    const above = anchor.top - GAP - POPOVER_HEIGHT;
    const top = below + POPOVER_HEIGHT <= height || above < GAP ? below : above;
    position = {
      position: "absolute",
      top: Math.max(GAP, Math.min(top, height - POPOVER_HEIGHT - GAP)),
      left: Math.max(GAP, Math.min(anchor.left, width - POPOVER_WIDTH - GAP)),
    };
  }

  return (
    <>
      <DateField
        ref={fieldRef}
        value={value}
        expanded={anchor !== null}
        onPress={open}
        onFocus={(event) => {
          if (ignoreNextFocus.current) return;
          // Mouse and touch open on press; this covers arriving by keyboard
          const element = event.target as unknown as HTMLElement;
          if (element.matches(":focus-visible")) open();
        }}
        onBlur={() => {
          ignoreNextFocus.current = false;
        }}
        placeholder={placeholder}
        accessibilityLabel={accessibilityLabel}
        error={error}
      />

      <Modal
        visible={anchor !== null}
        transparent
        animationType="none"
        onRequestClose={close}
        onDismiss={returnFocus}
      >
        <View style={[styles.overlay, !isAnchored && styles.overlayCentered]}>
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={close}
            tabIndex={-1}
            accessibilityLabel={t("form.close")}
          />
          <View style={[styles.popover, position]}>
            <CalendarPicker
              value={value}
              minDate={minDate}
              maxDate={maxDate}
              autoFocus
              onSelect={(date) => {
                close();
                // Stored at noon so time zones can't shift the day
                onValueChange(fromInputDateString(toInputDateString(date)));
              }}
            />
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
  },
  overlayCentered: {
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    backgroundColor: "rgba(17, 24, 39, 0.45)",
  },
  popover: {
    width: POPOVER_WIDTH,
    maxWidth: "100%",
    padding: POPOVER_PADDING,
    backgroundColor: theme.colors.backgroundSecondary,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    shadowColor: "#111827",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 24,
  },
});
