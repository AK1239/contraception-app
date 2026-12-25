import type { Ref } from "react";
import type { FocusHandle } from "../../types/focus";

export interface DateQuestionInputProps {
  value: Date | undefined;
  onValueChange: (date: Date) => void;
  minDate: Date;
  maxDate: Date;
  placeholder?: string;
  accessibilityLabel?: string;
  error?: boolean;
  /** `focus()` opens the calendar. */
  ref?: Ref<FocusHandle>;
}
