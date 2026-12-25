import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import {
  addDays,
  addMonths,
  clampDay,
  getMonthGrid,
  isDayInRange,
  isMonthInRange,
  isSameDay,
} from "../../utils/calendarGrid";
import { webTransition, type InteractiveState } from "../../utils/formStyles";
import { theme } from "../../utils/theme";

const YEARS_PER_PAGE = 12;
const CELL_HEIGHT = 40;
/** Header, weekday row, six weeks and the Today button: identical in every view. */
export const CALENDAR_HEIGHT = 364;

type CalendarView = "days" | "months" | "years";

interface CalendarPickerProps {
  value?: Date;
  /** Receives the chosen day at local midnight. */
  onSelect: (date: Date) => void;
  minDate?: Date;
  maxDate?: Date;
  /** Move keyboard focus to the selected day on mount (web). */
  autoFocus?: boolean;
  /** Extra styling for individual days, e.g. fertile/safe highlighting. */
  getDayStyle?: (date: Date) => { cell?: StyleProp<ViewStyle>; text?: StyleProp<TextStyle> };
  /** Small caption under the day number. */
  getDayCaption?: (date: Date) => string | undefined;
}

type Focusable = { focus?: () => void };

/**
 * Month calendar with quick month and year selection. Tapping the title goes
 * to years, then months, then days, so distant dates take three taps.
 */
export function CalendarPicker({
  value,
  onSelect,
  minDate,
  maxDate,
  autoFocus = false,
  getDayStyle,
  getDayCaption,
}: CalendarPickerProps) {
  const { t, i18n } = useTranslation();
  const [view, setView] = useState<CalendarView>("days");
  // The day the keyboard is on; its month is the month on display.
  const [cursor, setCursor] = useState(() => clampDay(value ?? new Date(), minDate, maxDate));
  const cursorRef = useRef<Focusable | null>(null);
  const shouldFocusCursor = useRef(autoFocus);

  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const today = new Date();
  const firstYearOnPage = Math.floor(year / YEARS_PER_PAGE) * YEARS_PER_PAGE;

  const { monthNames, weekdayNames, title } = useMemo(() => {
    const format = (date: Date, options: Intl.DateTimeFormatOptions) =>
      date.toLocaleDateString(i18n.language, options);
    return {
      monthNames: Array.from({ length: 12 }, (_, i) =>
        format(new Date(2024, i, 1), { month: "short" })
      ),
      // 7 January 2024 is a Sunday
      weekdayNames: Array.from({ length: 7 }, (_, i) =>
        format(new Date(2024, 0, 7 + i), { weekday: "short" })
      ),
      title: format(new Date(year, month, 1), { month: "long", year: "numeric" }),
    };
  }, [i18n.language, year, month]);

  useEffect(() => {
    if (Platform.OS !== "web" || !shouldFocusCursor.current || view !== "days") return;
    shouldFocusCursor.current = false;
    cursorRef.current?.focus?.();
  }, [cursor, view]);

  const moveCursor = (date: Date, focus = false) => {
    shouldFocusCursor.current = focus;
    setCursor(clampDay(date, minDate, maxDate));
  };

  const handleGridKeyDown = (event: { key: string; preventDefault: () => void }) => {
    const moves: Record<string, () => Date> = {
      ArrowLeft: () => addDays(cursor, -1),
      ArrowRight: () => addDays(cursor, 1),
      ArrowUp: () => addDays(cursor, -7),
      ArrowDown: () => addDays(cursor, 7),
      PageUp: () => addMonths(cursor, -1),
      PageDown: () => addMonths(cursor, 1),
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    moveCursor(move(), true);
  };
  // onKeyDown is web-only and missing from React Native's View types
  const gridKeyboardProps = (Platform.OS === "web" ? { onKeyDown: handleGridKeyDown } : {}) as object;

  const step = view === "days" ? 1 : view === "months" ? 12 : YEARS_PER_PAGE * 12;
  const isYearInRange = (y: number) =>
    (!minDate || y >= minDate.getFullYear()) && (!maxDate || y <= maxDate.getFullYear());

  const canGoPrevious =
    view === "days"
      ? isMonthInRange(year, month - 1, minDate, maxDate)
      : isYearInRange(view === "months" ? year - 1 : firstYearOnPage - 1);
  const canGoNext =
    view === "days"
      ? isMonthInRange(year, month + 1, minDate, maxDate)
      : isYearInRange(view === "months" ? year + 1 : firstYearOnPage + YEARS_PER_PAGE);

  const heading =
    view === "days"
      ? title
      : view === "months"
        ? String(year)
        : `${firstYearOnPage} – ${firstYearOnPage + YEARS_PER_PAGE - 1}`;

  const renderArrow = (direction: -1 | 1, enabled: boolean) => (
    <Pressable
      onPress={() => moveCursor(addMonths(cursor, direction * step))}
      disabled={!enabled}
      accessibilityRole="button"
      accessibilityLabel={direction < 0 ? t("form.previous") : t("form.next")}
      hitSlop={6}
      style={({ pressed, hovered }: InteractiveState) => [
        styles.arrow,
        (hovered || pressed) && enabled && styles.hovered,
        !enabled && styles.disabled,
      ]}
    >
      <Ionicons
        name={direction < 0 ? "chevron-back" : "chevron-forward"}
        size={20}
        color={theme.colors.primary}
      />
    </Pressable>
  );

  const renderTile = (label: string, selected: boolean, enabled: boolean, onPress: () => void) => (
    <Pressable
      key={label}
      onPress={onPress}
      disabled={!enabled}
      accessibilityRole="button"
      aria-selected={selected}
      style={({ pressed, hovered }: InteractiveState) => [
        styles.tile,
        (hovered || pressed) && enabled && styles.hovered,
        selected && styles.selected,
        !enabled && styles.disabled,
      ]}
    >
      <Text style={[styles.tileText, selected && styles.selectedText]}>{label}</Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {renderArrow(-1, canGoPrevious)}
        <Pressable
          onPress={() => setView(view === "days" ? "years" : "days")}
          accessibilityRole="button"
          accessibilityLabel={`${heading}. ${t("form.chooseYear")}`}
          style={({ pressed, hovered }: InteractiveState) => [
            styles.title,
            (hovered || pressed) && styles.hovered,
          ]}
        >
          <Text style={styles.titleText}>{heading}</Text>
          <Ionicons
            name={view === "days" ? "chevron-down" : "chevron-up"}
            size={16}
            color={theme.colors.primary}
          />
        </Pressable>
        {renderArrow(1, canGoNext)}
      </View>

      <View style={styles.body}>
        {view === "days" && (
          <>
            <View style={styles.week}>
              {weekdayNames.map((name) => (
                <Text key={name} style={styles.weekday}>
                  {name}
                </Text>
              ))}
            </View>
            <View style={styles.grid} {...gridKeyboardProps}>
              {getMonthGrid(year, month).map((date) => {
                const key = date.toDateString();
                if (date.getMonth() !== month) return <View key={key} style={styles.dayCell} />;

                const enabled = isDayInRange(date, minDate, maxDate);
                const selected = isSameDay(date, value);
                const isToday = isSameDay(date, today);
                const isCursor = isSameDay(date, cursor);
                const extra = getDayStyle?.(date);
                const caption = getDayCaption?.(date);
                return (
                  <View key={key} style={styles.dayCell}>
                    <Pressable
                      ref={(node) => {
                        if (isCursor) cursorRef.current = node as Focusable | null;
                      }}
                      onPress={() => {
                        setCursor(date);
                        onSelect(date);
                      }}
                      disabled={!enabled}
                      tabIndex={isCursor ? 0 : -1}
                      accessibilityRole="button"
                      accessibilityLabel={date.toLocaleDateString(i18n.language, {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                      aria-selected={selected}
                      style={({ pressed, hovered }: InteractiveState) => [
                        styles.day,
                        extra?.cell,
                        isToday && styles.today,
                        (hovered || pressed) && enabled && styles.hovered,
                        selected && styles.selected,
                        !enabled && styles.disabled,
                      ]}
                    >
                      <Text
                        style={[
                          styles.dayText,
                          extra?.text,
                          isToday && styles.todayText,
                          selected && styles.selectedText,
                        ]}
                      >
                        {date.getDate()}
                      </Text>
                      {caption !== undefined && (
                        <Text style={[styles.caption, selected && styles.selectedText]}>{caption}</Text>
                      )}
                    </Pressable>
                  </View>
                );
              })}
            </View>
          </>
        )}

        {view === "months" && (
          <View style={styles.grid}>
            {monthNames.map((name, index) =>
              renderTile(
                name,
                index === month,
                isMonthInRange(year, index, minDate, maxDate),
                () => {
                  moveCursor(addMonths(cursor, index - month), true);
                  setView("days");
                }
              )
            )}
          </View>
        )}

        {view === "years" && (
          <View style={styles.grid}>
            {Array.from({ length: YEARS_PER_PAGE }, (_, i) => firstYearOnPage + i).map((y) =>
              renderTile(String(y), y === year, isYearInRange(y), () => {
                moveCursor(addMonths(cursor, (y - year) * 12));
                setView("months");
              })
            )}
          </View>
        )}
      </View>

      {isDayInRange(today, minDate, maxDate) && (
        <Pressable
          onPress={() => {
            setView("days");
            moveCursor(today);
            onSelect(clampDay(today));
          }}
          accessibilityRole="button"
          style={({ pressed, hovered }: InteractiveState) => [
            styles.todayButton,
            (hovered || pressed) && styles.hovered,
          ]}
        >
          <Text style={styles.todayButtonText}>{t("form.today")}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: 40,
    marginBottom: 8,
  },
  arrow: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    ...webTransition,
  },
  title: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: theme.borderRadius.sm,
    ...webTransition,
  },
  titleText: {
    ...theme.fonts.bold,
    fontSize: 16,
    color: theme.colors.textPrimary,
  },
  body: {
    height: 32 + CELL_HEIGHT * 6,
  },
  week: {
    flexDirection: "row",
    height: 32,
    alignItems: "center",
  },
  weekday: {
    ...theme.fonts.semiBold,
    flex: 1,
    textAlign: "center",
    fontSize: 12,
    color: theme.colors.textSecondary,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  dayCell: {
    width: `${100 / 7}%`,
    height: CELL_HEIGHT,
    padding: 2,
  },
  day: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "transparent",
    ...webTransition,
  },
  dayText: {
    ...theme.fonts.medium,
    fontSize: 14,
    color: theme.colors.textPrimary,
  },
  caption: {
    ...theme.fonts.regular,
    fontSize: 9,
    lineHeight: 10,
    color: theme.colors.textSecondary,
  },
  today: {
    borderColor: theme.colors.primary,
  },
  todayText: {
    ...theme.fonts.bold,
    color: theme.colors.primary,
  },
  hovered: {
    backgroundColor: theme.colors.primarySoft,
  },
  selected: {
    backgroundColor: theme.colors.primary,
  },
  selectedText: {
    ...theme.fonts.bold,
    color: "#FFFFFF",
  },
  disabled: {
    opacity: 0.3,
  },
  tile: {
    width: `${100 / 3}%`,
    height: 60,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: theme.borderRadius.md,
    ...webTransition,
  },
  tileText: {
    ...theme.fonts.medium,
    fontSize: 15,
    color: theme.colors.textPrimary,
  },
  todayButton: {
    alignSelf: "center",
    marginTop: 8,
    height: 36,
    paddingHorizontal: 20,
    justifyContent: "center",
    borderRadius: theme.borderRadius.sm,
    ...webTransition,
  },
  todayButtonText: {
    ...theme.fonts.semiBold,
    fontSize: 14,
    color: theme.colors.primary,
  },
});
