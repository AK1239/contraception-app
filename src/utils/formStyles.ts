import { Platform, StyleSheet, type PressableStateCallbackType, type ViewStyle } from "react-native";
import { theme } from "./theme";

/** Forms and their footers share one column so their edges line up on desktop. */
const FORM_MAX_WIDTH = 776;

/** Pressable state including the hover flag react-native-web adds. */
export type InteractiveState = PressableStateCallbackType & { hovered?: boolean };

/** Smooth hover/focus/selection changes on web; native has no CSS transitions. */
export const webTransition = (Platform.OS === "web"
  ? {
      transitionProperty: "background-color, border-color, box-shadow, color, opacity",
      transitionDuration: "150ms",
    }
  : {}) as ViewStyle;

/** Hide the outline on containers focused from code; their card shows the active state. */
export const webNoOutline = (Platform.OS === "web"
  ? { outlineStyle: "none" }
  : {}) as unknown as ViewStyle;

export const formStyles = StyleSheet.create({
  /** Centres page content on desktop; pair with horizontal page padding. */
  column: {
    width: "100%",
    maxWidth: FORM_MAX_WIDTH,
    alignSelf: "center",
  },
  card: {
    backgroundColor: theme.colors.backgroundSecondary,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 16,
    shadowColor: "#111827",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
    ...webTransition,
  },
  cardDesktop: {
    padding: 24,
  },
  /** The question currently being answered. */
  cardActive: {
    borderColor: theme.colors.primaryBorder,
    shadowColor: theme.colors.primary,
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  cardError: {
    borderColor: theme.colors.error,
  },
  errorText: {
    ...theme.fonts.medium,
    color: "#DC2626",
    fontSize: 13,
    lineHeight: 18,
    marginTop: 8,
  },
});

/** react-native-web only presses buttons with Space; radios and checkboxes need it too */
export const pressOnSpace = (onPress: () => void) =>
  Platform.OS === "web"
    ? {
        onKeyDown: (event: { key: string; repeat?: boolean; preventDefault: () => void }) => {
          if (event.key !== " ") return;
          event.preventDefault();
          if (!event.repeat) onPress();
        },
      }
    : {};
