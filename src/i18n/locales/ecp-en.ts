/**
 * Emergency Contraception Safety (ECP) - English
 * WHO MEC 2025
 */
export const ecpEn = {
  sections: {
    "ecp-patient-inputs": "Emergency Contraception Safety Assessment",
  },
  questions: {
    hours_since_intercourse: "Hours since unprotected intercourse",
    BMI: "Body mass index",
    pregnancy: "Suspected or confirmed pregnancy",
    breastfeeding: "Breastfeeding",
    ectopic_history: "History of ectopic pregnancy",
    severe_CVD:
      "History of severe cardiovascular disease (ischemic heart disease, stroke, thromboembolism)",
    migraine: "Migraine",
    severe_liver_disease: "Severe liver disease (jaundice/cirrhosis)",
    CYP3A4_inducer:
      "Taking CYP3A4 enzyme-inducing medications (rifampicin, carbamazepine, phenytoin, phenobarbital, efavirenz, rifabutin, oxcarbazepine, primidone, St John's wort)",
    repeat_ECP_cycle: "Repeated ECP use in same cycle",
    sexual_assault: "Sexual assault / rape",
    ovulation_timing: "Can ovulation in this cycle be reliably estimated?",
    assault_STI_risk: "Individual risk of STI after the assault",
    current_PID: "Current pelvic inflammatory disease (PID)",
    current_cervicitis: "Current purulent cervicitis, gonorrhoea or chlamydia",
    puerperal_sepsis: "Puerperal sepsis",
    unexplained_bleeding: "Unexplained vaginal bleeding suspicious for a serious condition",
    cervical_cancer: "Cervical cancer awaiting treatment",
    severe_thrombocytopenia: "Severe thrombocytopenia (very low platelets)",
    septic_abortion: "Immediately after a septic abortion",
    distorted_uterine_cavity: "Distorted uterine cavity (fibroids or abnormal anatomy)",
    pelvic_TB: "Pelvic tuberculosis",
    endometrial_cancer: "Endometrial cancer",
    GTD_elevated_hCG: "Gestational trophoblastic disease: persistently elevated β-hCG or malignant",
    GTD_decreasing_hCG: "Gestational trophoblastic disease: β-hCG decreasing or undetectable",
    ovarian_cancer: "Ovarian cancer",
    postpartum_48h_4w: "Gave birth between 48 hours and 4 weeks ago",
    severe_HIV: "HIV with severe or advanced disease (WHO stage 3 or 4)",
  },
  groups: {
    "ecp-checkboxes": "Patient factors (tick if yes)",
    "cu-iucd-infection-bleeding": "Copper IUCD checks: infection, bleeding and cervix (tick if yes)",
    "cu-iucd-other": "Copper IUCD checks: other conditions (tick if yes)",
  },
  options: {
    ovulation_timing: {
      not_yet: "Yes, ovulation has not happened yet",
      within_5_days: "Yes, ovulation was 5 days ago or less",
      over_5_days: "Yes, ovulation was more than 5 days ago",
      unknown: "No, it cannot be reliably estimated",
    },
    assault_STI_risk: {
      high: "High",
      low: "Low",
    },
  },
  placeholders: {
    hours_since_intercourse: "Enter hours",
    BMI: "Enter BMI (optional)",
  },
  getResults: "Get Results",
  methods: {
    lng: "LNG 1.5 mg",
    upa: "UPA 30 mg",
    coc: "COC Yuzpe",
  },
  safety: {
    SAFE: "SAFE",
    USE_WITH_CAUTION: "USE WITH CAUTION",
    AVOID: "AVOID",
  },
  eligibility: {
    ELIGIBLE: "Eligible",
    PREFERRED: "Preferred pill",
    LESS_EFFECTIVE: "Less effective",
    NOT_INDICATED: "Not indicated",
    NOT_RECOMMENDED: "Not recommended",
  },
  dose: {
    lng: "1.5 mg single dose or 0.75 mg × 2 doses 12h apart",
    upa: "30 mg single dose",
    coc: "100 µg EE + 0.5 mg LNG × 2 doses 12h apart",
  },
  results: {
    mainTitle: "Emergency Contraception Safety Result",
    subtitle: "Based on WHO MEC 6th edition, 2025. Covers the copper IUCD, LNG, UPA and COC.",
    notApplicableTitle: "Emergency Contraception Not Applicable",
    notApplicableMessage:
      "Emergency pills cannot be used and a copper IUCD must not be inserted (MEC 4) in confirmed or suspected pregnancy. If pregnancy is only suspected, do a pregnancy test and reassess.",
    recommendedOption: "Recommended option",
    alternativeOptions: "Alternative options",
    mecByMethod: "MEC by method",
    warnings: "Warnings",
    doseInstructions: "Dose instructions",
    clinicalReminders: "Clinical reminders",
    goBack: "Go Back",
    recommendedUpa: "UPA 30 mg (most effective pill ≤120h)",
    recommendedUpaShort: "UPA 30 mg",
    altLng: "LNG 1.5 mg",
    altCoc: "COC Yuzpe method",
    copperIUCDRecommended: "Copper IUCD (Cu-IUCD)",
    copperIUCDSummary: "The most effective emergency method (over 99%). It works immediately, needs no backup and continues as regular contraception.",
    noRecommendation: "No routine recommendation",
    noMethodAvailable: "No emergency method can be recommended. Do a pregnancy test if the next period is late, and discuss regular contraception.",
    specialistOnly: "Emergency pills are past their time limit. A copper IUCD is generally avoided here and needs specialist assessment before it is considered.",
  },
  warnings: {
    breastfeeding:
      "Avoid breastfeeding for 7 days after UPA. Express and discard breast milk.",
    obesity:
      "Emergency pills may be less effective in obesity. The copper IUCD is not affected by BMI.",
    cvd: "Use with caution due to CVD risk.",
    cyp3a4:
      "Hormone levels may be reduced. Consider double-dose LNG (3 mg).",
    repeatEcp: "Repeated use may cause irregular bleeding.",
    sexualAssault:
      "Offer STI prophylaxis, offer HIV PEP, provide psychological support.",
    timeWindowExceeded:
      "Emergency pills are not recommended after 120 hours.",
  },
  reminders: {
    noSTI: "ECPs do not prevent STIs",
    condomCounseling: "Recommend condom use and regular contraception counseling",
  },
  cuIUCD: {
    decision: {
      RECOMMENDED: "RECOMMENDED",
      GENERALLY_AVOID: "GENERALLY AVOID",
      DO_NOT_INSERT: "DO NOT INSERT",
      OUTSIDE_WINDOW: "OUTSIDE WINDOW",
    },
    explanation: {
      RECOMMENDED: "No category 3 or 4 condition reported (MEC 1–2). Can be used after the checks below.",
      GENERALLY_AVOID: "Use only if the alternatives are unsuitable and specialist assessment supports it.",
      DO_NOT_INSERT: "Contraindicated. Treat or investigate the condition below and use another method.",
      OUTSIDE_WINDOW: "Insertion must be within 120 hours of intercourse, or within 5 days after a reliably estimated ovulation.",
    },
    highSTIRisk: "Sexual assault with high STI risk",
    name: "Copper IUCD (Cu-IUCD)",
    checksTitle: "Before insertion",
    counsellingTitle: "Copper IUCD counselling",
    checks: {
      timing: "Confirm the time of intercourse and that insertion is within the window",
      pregnancy: "Reasonably exclude existing pregnancy",
      infection: "Assess for current PID, cervicitis and STI risk",
      bleeding: "Investigate suspicious unexplained vaginal bleeding",
      screening: "Do not delay insertion for routine STI screening if there are no symptoms or signs of infection",
      notExcluded: "These do not rule it out: never having given birth, adolescence, breastfeeding, obesity, hypertension, diabetes, previous ectopic pregnancy, previous PID without current infection, previous caesarean section, or HIV without severe disease or active genital infection",
    },
    counselling: {
      effective: "Over 99% effective, and keeps working as regular contraception",
      bleeding: "Periods may be heavier or more painful",
      sti: "Does not protect against STIs or HIV",
      removal: "Can be removed at any time",
      ectopic: "If pregnancy occurs with the device in place, assess promptly for ectopic pregnancy",
    },
  },
};
