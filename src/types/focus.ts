/** Implemented by every form control that automatic navigation can move to. */
export interface FocusHandle {
  focus: () => void;
}
