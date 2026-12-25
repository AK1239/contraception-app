/**
 * Emergency Contraception Safety - Section Configuration
 *
 * Single-section, checkbox-driven input. Unticked = No (0), Ticked = Yes (1).
 * WHO MEC 2025.
 */

import type { AnswerValue } from "../types/questionnaire";
import type { SectionQuestion } from "../types/sections";

/** ECP answer state - checkbox values (true=1, false=0) + numeric inputs */
export type ECPAnswerState = Record<string, AnswerValue | undefined>;

/** Emergency methods are used within 120 hours (5 days) of intercourse */
export const EC_WINDOW_HOURS = 120;

/**
 * Conditions that limit copper IUCD insertion, with their WHO MEC category for
 * initiation. The first group is the emergency contraception guidance; the
 * second comes from the general Cu-IUCD criteria and matches src/rules.
 */
export const CU_IUCD_CONDITIONS = [
  { id: "current_PID", mec: 4, group: "cu-iucd-infection-bleeding" },
  { id: "current_cervicitis", mec: 4, group: "cu-iucd-infection-bleeding" },
  { id: "puerperal_sepsis", mec: 4, group: "cu-iucd-infection-bleeding" },
  { id: "unexplained_bleeding", mec: 4, group: "cu-iucd-infection-bleeding" },
  { id: "cervical_cancer", mec: 4, group: "cu-iucd-infection-bleeding" },
  { id: "severe_thrombocytopenia", mec: 3, group: "cu-iucd-infection-bleeding" },
  { id: "septic_abortion", mec: 4, group: "cu-iucd-other" },
  { id: "distorted_uterine_cavity", mec: 4, group: "cu-iucd-other" },
  { id: "pelvic_TB", mec: 4, group: "cu-iucd-other" },
  { id: "endometrial_cancer", mec: 4, group: "cu-iucd-other" },
  { id: "GTD_elevated_hCG", mec: 4, group: "cu-iucd-other" },
  { id: "GTD_decreasing_hCG", mec: 3, group: "cu-iucd-other" },
  { id: "ovarian_cancer", mec: 3, group: "cu-iucd-other" },
  { id: "postpartum_48h_4w", mec: 3, group: "cu-iucd-other" },
  { id: "severe_HIV", mec: 3, group: "cu-iucd-other" },
] as const;

/**
 * Ovulation timing only changes the result once 120 hours have passed, so the
 * question is hidden until then.
 */
export function getEcpQuestions<Q extends { id: string }>(
  questions: Q[],
  answers: ECPAnswerState
): Q[] {
  const hours = answers.hours_since_intercourse;
  const pastWindow = typeof hours === "number" && hours > EC_WINDOW_HOURS;
  return pastWindow ? questions : questions.filter((q) => q.id !== "ovulation_timing");
}

/** Single section with all inputs */
export const ECP_SECTIONS: { key: string; title: string; questions: SectionQuestion[] }[] = [
  {
    key: "ecp-patient-inputs",
    title: "Emergency Contraception Safety Assessment",
    questions: [
      // Numeric inputs first (required for time window)
      {
        id: "hours_since_intercourse",
        text: "Hours since unprotected intercourse",
        type: "numeric",
        required: true,
        // Up to 3 weeks: the ovulation rule can apply well after 120 hours
        validation: { min: 0, max: 504 },
        metadata: { unit: "hours", placeholder: "Enter hours" },
      },
      {
        id: "ovulation_timing",
        text: "Can ovulation in this cycle be reliably estimated?",
        type: "select-one",
        required: true,
        metadata: {
          options: [
            { value: "not_yet", label: "Yes, ovulation has not happened yet" },
            { value: "within_5_days", label: "Yes, ovulation was 5 days ago or less" },
            { value: "over_5_days", label: "Yes, ovulation was more than 5 days ago" },
            { value: "unknown", label: "No, it cannot be reliably estimated" },
          ],
        },
      },
      {
        id: "BMI",
        text: "Body mass index",
        type: "numeric",
        required: false,
        validation: { min: 10, max: 80 },
        metadata: { unit: "kg/m²", placeholder: "Enter BMI (optional)" },
      },
      // Checkbox group - Patient Input Checkboxes
      {
        id: "pregnancy",
        text: "Suspected or confirmed pregnancy",
        type: "yes-no",
        required: false,
        metadata: { group: "ecp-checkboxes", groupTitle: "Patient factors (tick if yes)" },
      },
      {
        id: "breastfeeding",
        text: "Breastfeeding",
        type: "yes-no",
        required: false,
        metadata: { group: "ecp-checkboxes" },
      },
      {
        id: "ectopic_history",
        text: "History of ectopic pregnancy",
        type: "yes-no",
        required: false,
        metadata: { group: "ecp-checkboxes" },
      },
      {
        id: "severe_CVD",
        text: "History of severe cardiovascular disease (ischemic heart disease, stroke, thromboembolism)",
        type: "yes-no",
        required: false,
        metadata: { group: "ecp-checkboxes" },
      },
      {
        id: "migraine",
        text: "Migraine",
        type: "yes-no",
        required: false,
        metadata: { group: "ecp-checkboxes" },
      },
      {
        id: "severe_liver_disease",
        text: "Severe liver disease (jaundice/cirrhosis)",
        type: "yes-no",
        required: false,
        metadata: { group: "ecp-checkboxes" },
      },
      {
        id: "CYP3A4_inducer",
        text: "Taking CYP3A4 enzyme-inducing medications (rifampicin, carbamazepine, phenytoin, phenobarbital, efavirenz, rifabutin, oxcarbazepine, primidone, St John's wort)",
        type: "yes-no",
        required: false,
        metadata: { group: "ecp-checkboxes" },
      },
      {
        id: "repeat_ECP_cycle",
        text: "Repeated ECP use in same cycle",
        type: "yes-no",
        required: false,
        metadata: { group: "ecp-checkboxes" },
      },
      {
        id: "sexual_assault",
        text: "Sexual assault / rape",
        type: "yes-no",
        required: false,
        metadata: { group: "ecp-checkboxes" },
      },
      {
        id: "assault_STI_risk",
        text: "Individual risk of STI after the assault",
        type: "select-one",
        required: true,
        conditional: { dependsOn: "sexual_assault", expectedValue: true },
        metadata: {
          options: [
            { value: "high", label: "High" },
            { value: "low", label: "Low" },
          ],
        },
      },
      // Copper IUCD checks; text comes from the ecp translations
      ...CU_IUCD_CONDITIONS.map(
        ({ id, group }): SectionQuestion => ({
          id,
          text: id,
          type: "yes-no",
          required: false,
          metadata: { group, groupTitle: group },
        })
      ),
    ],
  },
];
