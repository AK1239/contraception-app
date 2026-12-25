import React, { useRef, useEffect, useState, useLayoutEffect } from "react";
import { Platform, View, StyleSheet, ScrollView } from "react-native";
import { Text } from "react-native-paper";
import { useTranslation } from "react-i18next";
import type { SectionQuestion } from "../../types/sections";
import type { AnswerState } from "../../types/rules";
import type { AnswerValue } from "../../types/questionnaire";
import { getVisibleSectionQuestions } from "../../utils/sectionQuestionVisibility";
import { SectionQuestionInput } from "./SectionQuestionInput";
import { CheckboxGroup } from "./CheckboxGroup";
import { theme } from "../../utils/theme";
import { useDesktopLayout } from "../../hooks/useDesktopLayout";
import { formStyles } from "../../utils/formStyles";
import type { FocusHandle } from "../../types/focus";
import type { CompletionReason } from "../shared/NumberField";

/**
 * Collapses a flat list of visible questions into renderable "rows":
 * - Questions sharing the same metadata.group become one grouped row
 * - All other questions are individual rows
 */
type QuestionRow =
  | { kind: "single"; question: SectionQuestion }
  | { kind: "group"; groupKey: string; questions: SectionQuestion[] };

function buildRows(questions: SectionQuestion[]): QuestionRow[] {
  const rows: QuestionRow[] = [];
  const seenGroups = new Set<string>();

  for (const q of questions) {
    const group = q.metadata?.group;
    if (group) {
      if (!seenGroups.has(group)) {
        seenGroups.add(group);
        rows.push({
          kind: "group",
          groupKey: group,
          questions: questions.filter((x) => x.metadata?.group === group),
        });
      }
      // subsequent questions in the same group are already included above
    } else {
      rows.push({ kind: "single", question: q });
    }
  }

  return rows;
}

const rowKey = (row: QuestionRow) =>
  row.kind === "group" ? row.groupKey : row.question.id;

/** Read-only statements are select-one questions with no options. */
const isInfoRow = (row: QuestionRow) =>
  row.kind === "single" &&
  row.question.type === "select-one" &&
  !row.question.metadata?.options?.length;

/** Whether the row still needs an answer. Grouped tick boxes start out as `false`. */
function isRowUnanswered(row: QuestionRow, answers: AnswerState): boolean {
  if (row.kind === "group") return row.questions.every((q) => !answers[q.id]);
  const value = answers[row.question.id];
  return value === undefined || value === null || value === "";
}

/** Lets the selected state show before the form moves on. */
const SELECTION_DELAY = 150;
const SCROLL_DURATION = 350;
const SCROLL_OFFSET = 20;

const NO_ERRORS: Record<string, string> = {};

/** Section-like shape for questionnaire pages (supports both MEC and FAB sections) */
export interface SectionPageSection {
  key?: string;
  title: string;
  questions: SectionQuestion[];
}

interface SectionPageProps {
  section: SectionPageSection;
  answers: AnswerState;
  onAnswerChange: (questionId: string, value: AnswerValue) => void;
  errors?: Record<string, string>;
  /** Optional content rendered above the section header (e.g. MEC info box) */
  topContent?: React.ReactNode;
}

/**
 * Renders an entire questionnaire section on one page.
 * All questions in the section are shown with conditional visibility.
 *
 * Finishing an answer moves to the next question: immediately for single
 * choices and dates, on Enter or at full length for numbers. Questions that
 * take several answers never move on by themselves, and changing an earlier
 * answer stays put unless the next question is still open.
 */
export function SectionPage({
  section,
  answers,
  onAnswerChange,
  errors = NO_ERRORS,
  topContent,
}: SectionPageProps) {
  const { t } = useTranslation();
  const isDesktop = useDesktopLayout();
  const visibleQuestions = getVisibleSectionQuestions(section.questions, answers);
  // A select-one without options is an information panel, not a question
  const questionCount = visibleQuestions.filter(
    (question) => !(question.type === "select-one" && question.metadata?.options?.length === 0)
  ).length;
  const scrollViewRef = useRef<ScrollView>(null);
  const contentRef = useRef<View>(null);
  const rowViews = useRef<Map<string, View>>(new Map());
  const rowInputs = useRef<Map<string, FocusHandle>>(new Map());
  const viewport = useRef({ scrollY: 0, height: 0 });
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [editedIds, setEditedIds] = useState<ReadonlySet<string>>(new Set());

  // Timers outlive the render that started them, so they read answers from here
  const latest = useRef({ answers, questions: section.questions });
  useLayoutEffect(() => {
    latest.current = { answers, questions: section.questions };
  });

  // Start each section at the top
  const sectionId = section.key ?? section.title;
  useLayoutEffect(() => {
    scrollViewRef.current?.scrollTo({ y: 0, animated: false });
    return () => clearTimeout(advanceTimer.current);
  }, [sectionId]);

  /** Calls back with the row's top edge in scroll-content coordinates. */
  const measureRow = (key: string, onMeasured: (y: number) => void) => {
    const view = rowViews.current.get(key);
    if (view && contentRef.current) {
      view.measureLayout(contentRef.current, (_x, y) => onMeasured(y));
    }
  };

  const scrollToY = (y: number) =>
    scrollViewRef.current?.scrollTo({ y: Math.max(0, y - SCROLL_OFFSET), animated: true });

  // A failed validation brings the first problem into view
  useEffect(() => {
    setEditedIds(new Set());
    const { answers: current, questions } = latest.current;
    const firstInvalid = buildRows(getVisibleSectionQuestions(questions, current)).find((row) =>
      row.kind === "group"
        ? row.questions.some((q) => errors[q.id])
        : errors[row.question.id]
    );
    if (firstInvalid) measureRow(rowKey(firstInvalid), scrollToY);
  }, [errors]);

  const advanceFrom = (questionId: string, delay: number, force = false) => {
    clearTimeout(advanceTimer.current);
    advanceTimer.current = setTimeout(() => {
      // Read now, not when scheduled: the answer may have revealed follow-ups
      const { answers: current, questions } = latest.current;
      const rows = buildRows(getVisibleSectionQuestions(questions, current));
      const index = rows.findIndex((row) => rowKey(row) === questionId);
      if (index < 0) return;
      const next = rows[index + 1];
      const target = rows.slice(index + 1).find((row) => !isInfoRow(row));
      if (!next || !target) return;
      if (!force && !isRowUnanswered(target, current)) return;

      const focusTarget = () => rowInputs.current.get(rowKey(target))?.focus();

      measureRow(rowKey(next), (y) => {
        const { scrollY, height } = viewport.current;
        // Already comfortably in the upper part of the screen
        if (y <= scrollY + height * 0.6) {
          focusTarget();
          return;
        }
        scrollToY(y);
        // Focus after scrolling so the calendar opens in the right place,
        // unless the user has moved somewhere else in the meantime
        const focused = Platform.OS === "web" ? document.activeElement : null;
        advanceTimer.current = setTimeout(() => {
          if (Platform.OS === "web" && document.activeElement !== focused) return;
          focusTarget();
        }, SCROLL_DURATION);
      });
    }, delay);
  };

  const handleAnswerChange = (question: SectionQuestion, value: AnswerValue) => {
    clearTimeout(advanceTimer.current);
    onAnswerChange(question.id, value);
    if (errors[question.id]) setEditedIds((ids) => new Set(ids).add(question.id));

    const isSingleChoice =
      question.type === "yes-no" || question.type === "select-one" || question.type === "date";
    if (isSingleChoice && value !== undefined) advanceFrom(question.id, SELECTION_DELAY);
  };

  const handleComplete = (question: SectionQuestion, reason: CompletionReason) =>
    advanceFrom(question.id, 0, reason === "enter");

  const registerRow = (key: string) => (view: View | null) => {
    if (view) rowViews.current.set(key, view);
    else rowViews.current.delete(key);
  };

  const registerInput = (key: string) => (handle: FocusHandle | null) => {
    if (handle) rowInputs.current.set(key, handle);
    else rowInputs.current.delete(key);
  };

  /** Hide an error once its question has been edited; Next validates again. */
  const errorFor = (questionId: string) =>
    editedIds.has(questionId) ? undefined : errors[questionId];

  return (
    <ScrollView
      ref={scrollViewRef}
      style={styles.container}
      contentContainerStyle={[styles.content, isDesktop && styles.contentDesktop]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      onLayout={(event) => {
        viewport.current.height = event.nativeEvent.layout.height;
      }}
      onScroll={(event) => {
        viewport.current.scrollY = event.nativeEvent.contentOffset.y;
      }}
      scrollEventThrottle={16}
    >
      <View ref={contentRef} style={formStyles.column}>
        {topContent}
        <View style={styles.header}>
          <Text style={[styles.title, isDesktop && styles.titleDesktop]}>{section.title}</Text>
          {questionCount > 0 && (
            <View style={styles.questionCountBadge}>
              <Text style={styles.questionCountText}>
                {questionCount === 1
                  ? t("questionnaire.questionCount", { count: questionCount })
                  : t("questionnaire.questionCountPlural", { count: questionCount })}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.questionsContainer}>
          {buildRows(visibleQuestions).map((row) => {
            const key = rowKey(row);
            if (row.kind === "group") {
              return (
                <View key={key} ref={registerRow(key)}>
                  <CheckboxGroup
                    ref={(view) =>
                      registerInput(key)(
                        view && {
                          focus: () => {
                            if (Platform.OS === "web") {
                              (view as unknown as HTMLElement).focus({ preventScroll: true });
                            }
                          },
                        }
                      )
                    }
                    questions={row.questions}
                    answers={answers}
                    onAnswerChange={onAnswerChange}
                    errors={errors}
                  />
                </View>
              );
            }

            const { question } = row;
            return (
              <View key={key} ref={registerRow(key)}>
                <SectionQuestionInput
                  ref={registerInput(key)}
                  question={question}
                  value={answers[question.id] as AnswerValue | undefined}
                  onValueChange={(value) => handleAnswerChange(question, value)}
                  onComplete={(reason) => handleComplete(question, reason)}
                  error={errorFor(question.id)}
                />
              </View>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.formBackground,
    minHeight: 200,
  },
  content: {
    padding: 16,
    paddingBottom: 48,
  },
  contentDesktop: {
    paddingHorizontal: 32,
    paddingTop: 28,
  },
  header: {
    marginBottom: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  title: {
    ...theme.fonts.bold,
    flex: 1,
    fontSize: 19,
    lineHeight: 26,
    color: theme.colors.textPrimary,
  },
  titleDesktop: {
    fontSize: 24,
    lineHeight: 32,
  },
  questionCountBadge: {
    backgroundColor: theme.colors.primarySoft,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: theme.borderRadius.xl,
  },
  questionCountText: {
    ...theme.fonts.semiBold,
    fontSize: 12,
    color: theme.colors.primary,
  },
  questionsContainer: {
    gap: 12,
  },
});
