import {
  CU_IUCD_CONDITIONS,
  ECP_SECTIONS,
  getEcpQuestions,
  type ECPAnswerState,
} from "../../config/ecpSections";
import { ecpEn } from "../../i18n/locales/ecp-en";
import { ecpSw } from "../../i18n/locales/ecp-sw";
import { evaluateECPSafety } from "../ecpSafetyEngine";

const COPPER = "ecp.results.copperIUCDRecommended";
const evaluate = (answers: ECPAnswerState) =>
  evaluateECPSafety({ hours_since_intercourse: 24, ...answers });

describe("copper IUCD as emergency contraception", () => {
  it.each([0, 72, 73, 120])("is preferred at %i hours, with pills as alternatives", (hours) => {
    const result = evaluate({ hours_since_intercourse: hours });
    expect(result.cuIUCD?.decision).toBe("RECOMMENDED");
    expect(result.recommendedOptionKey).toBe(COPPER);
    expect(result.alternativeOptionsKeys).toEqual([
      hours > 72 ? "ecp.results.recommendedUpa" : "ecp.results.recommendedUpaShort",
      "ecp.results.altLng",
      "ecp.results.altCoc",
    ]);
  });

  it("rules out every method in pregnancy", () => {
    const result = evaluate({ pregnancy: true });
    expect(result.notApplicable).toBe(true);
    expect(result.cuIUCD).toBeNull();
    expect(result.recommendedOption).toBe("");
  });

  it.each([
    ["current_PID", 4],
    ["current_cervicitis", 4],
    ["puerperal_sepsis", 4],
    ["unexplained_bleeding", 4],
    ["cervical_cancer", 4],
    ["severe_thrombocytopenia", 3],
    ["septic_abortion", 4],
    ["distorted_uterine_cavity", 4],
    ["pelvic_TB", 4],
    ["endometrial_cancer", 4],
    ["GTD_elevated_hCG", 4],
    ["GTD_decreasing_hCG", 3],
    ["ovarian_cancer", 3],
    ["postpartum_48h_4w", 3],
    ["severe_HIV", 3],
  ])("%s is category %i and falls back to a pill", (id, mec) => {
    const result = evaluate({ [id]: true });
    expect(result.cuIUCD).toMatchObject({
      decision: mec === 4 ? "DO_NOT_INSERT" : "GENERALLY_AVOID",
      conditions: [{ id, mec }],
    });
    expect(result.recommendedOptionKey).toBe("ecp.results.recommendedUpaShort");
    expect(result.alternativeOptionsKeys).not.toContain(COPPER);
  });

  it("lets a category 4 condition override category 3", () => {
    const { cuIUCD } = evaluate({ severe_thrombocytopenia: true, current_PID: true });
    expect(cuIUCD?.decision).toBe("DO_NOT_INSERT");
    expect(cuIUCD?.conditions.map(({ mec }) => mec)).toEqual([4, 3]);
  });

  it.each([
    ["high", "GENERALLY_AVOID"],
    [undefined, "GENERALLY_AVOID"],
    ["low", "RECOMMENDED"],
  ])("sexual assault with %s STI risk gives %s", (assault_STI_risk, decision) => {
    expect(evaluate({ sexual_assault: true, assault_STI_risk }).cuIUCD?.decision).toBe(decision);
  });

  it("ignores a leftover STI risk answer once sexual assault is unticked", () => {
    const result = evaluate({ sexual_assault: false, assault_STI_risk: "high" });
    expect(result.cuIUCD?.decision).toBe("RECOMMENDED");
  });

  it.each([{ BMI: 45 }, { breastfeeding: true }, { ectopic_history: true }, { severe_CVD: true }])(
    "is not excluded by %j",
    (answers) => {
      expect(evaluate(answers).recommendedOptionKey).toBe(COPPER);
    }
  );
});

describe("after 120 hours", () => {
  const late = (answers: ECPAnswerState) => evaluate({ hours_since_intercourse: 121, ...answers });

  it.each(["not_yet", "within_5_days"])("allows the copper IUCD when ovulation is %s", (timing) => {
    const result = late({ ovulation_timing: timing });
    expect(result.recommendedOptionKey).toBe(COPPER);
    expect(result.alternativeOptionsKeys).toEqual([]);
    expect(result.noRecommendationKey).toBeUndefined();
  });

  it.each(["over_5_days", "unknown", undefined])("recommends nothing when it is %s", (timing) => {
    const result = late({ ovulation_timing: timing });
    expect(result.cuIUCD?.decision).toBe("OUTSIDE_WINDOW");
    expect(result.recommendedOption).toBe("");
    expect(result.noRecommendationKey).toBe("ecp.results.noMethodAvailable");
  });

  it("refers a category 3 condition to a specialist", () => {
    const result = late({ ovulation_timing: "within_5_days", severe_HIV: true });
    expect(result.recommendedOption).toBe("");
    expect(result.noRecommendationKey).toBe("ecp.results.specialistOnly");
  });

  it("asks about ovulation only then", () => {
    const { questions } = ECP_SECTIONS[0];
    const asks = (hours?: number) =>
      getEcpQuestions(questions, { hours_since_intercourse: hours }).some(
        (q) => q.id === "ovulation_timing"
      );
    expect([asks(), asks(120), asks(121)]).toEqual([false, false, true]);
  });
});

describe("translations", () => {
  const keysOf = (value: object, prefix = ""): string[] =>
    Object.entries(value).flatMap(([key, child]) =>
      typeof child === "object" ? keysOf(child, `${prefix}${key}.`) : [prefix + key]
    );

  it("has the same keys in English and Swahili", () => {
    expect(keysOf(ecpSw).sort()).toEqual(keysOf(ecpEn).sort());
  });

  it("covers every question, group and option", () => {
    const keys = new Set(keysOf(ecpEn));
    for (const { id, metadata } of ECP_SECTIONS[0].questions) {
      expect(keys).toContain(`questions.${id}`);
      if (metadata?.group) expect(keys).toContain(`groups.${metadata.group}`);
      metadata?.options?.forEach(({ value }) => expect(keys).toContain(`options.${id}.${value}`));
    }
    expect(CU_IUCD_CONDITIONS).toHaveLength(15);
  });
});
