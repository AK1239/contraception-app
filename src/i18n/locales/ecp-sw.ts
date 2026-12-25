/**
 * Emergency Contraception Safety (ECP) - Swahili
 * WHO MEC 2025
 */
export const ecpSw = {
  sections: {
    "ecp-patient-inputs": "Tathmini ya Usalama wa Uzazi wa Mpango wa Dharura",
  },
  questions: {
    hours_since_intercourse: "Saa tangu ngono isiyo na kinga",
    BMI: "Kipimo cha uzani wa mwili",
    pregnancy: "Mimba inayoshukiwa au iliyothibitishwa",
    breastfeeding: "Kunyonyesha",
    ectopic_history: "Historia ya mimba nje ya tumbo",
    severe_CVD:
      "Historia ya ugonjwa mkali wa moyo na mishipa (ugonjwa wa moyo, kiharusi, thromboembolism)",
    migraine: "Kichwa",
    severe_liver_disease: "Ugonjwa mkali wa ini (yellow fever/cirrhosis)",
    CYP3A4_inducer:
      "Kuchukua dawa zinazochochea enzyme CYP3A4 (rifampicin, carbamazepine, phenytoin, phenobarbital, efavirenz, rifabutin, oxcarbazepine, primidone, St John's wort)",
    repeat_ECP_cycle: "Matumizi ya ECP yanayorudiwa katika mzunguko mmoja",
    sexual_assault: "Unyanyasaji wa kijinsia / ubakaji",
    ovulation_timing: "Je, muda wa yai kutoka katika mzunguko huu unaweza kukadiriwa kwa uhakika?",
    assault_STI_risk: "Hatari ya mtu binafsi ya kupata STI baada ya unyanyasaji",
    current_PID: "Maambukizi ya sasa ya viungo vya uzazi ndani ya nyonga (PID)",
    current_cervicitis: "Uvimbe wa sasa wa mlango wa kizazi wenye usaha, kisonono au klamidia",
    puerperal_sepsis: "Maambukizi makali baada ya kujifungua (puerperal sepsis)",
    unexplained_bleeding: "Kutokwa damu ukeni kusikoelezeka kunakoashiria tatizo kubwa",
    cervical_cancer: "Saratani ya mlango wa kizazi inayosubiri matibabu",
    severe_thrombocytopenia: "Upungufu mkubwa wa chembe sahani za damu (thrombocytopenia)",
    septic_abortion: "Mara tu baada ya mimba kuharibika kwa maambukizi (septic abortion)",
    distorted_uterine_cavity: "Umbo la ndani la mfuko wa uzazi limebadilika (fibroidi au maumbile yasiyo ya kawaida)",
    pelvic_TB: "Kifua kikuu cha nyonga",
    endometrial_cancer: "Saratani ya utando wa mfuko wa uzazi",
    GTD_elevated_hCG: "Ugonjwa wa trofoblasti wa ujauzito: β-hCG inabaki juu au ni saratani",
    GTD_decreasing_hCG: "Ugonjwa wa trofoblasti wa ujauzito: β-hCG inapungua au haionekani",
    ovarian_cancer: "Saratani ya ovari",
    postpartum_48h_4w: "Amejifungua kati ya saa 48 na wiki 4 zilizopita",
    severe_HIV: "VVU yenye ugonjwa mkali (hatua ya 3 au 4 ya WHO)",
  },
  groups: {
    "ecp-checkboxes": "Hali za mgonjwa (weka alama kama ndiyo)",
    "cu-iucd-infection-bleeding": "Ukaguzi wa Copper IUCD: maambukizi, kutokwa damu na mlango wa kizazi (weka alama kama ndiyo)",
    "cu-iucd-other": "Ukaguzi wa Copper IUCD: hali nyingine (weka alama kama ndiyo)",
  },
  options: {
    ovulation_timing: {
      not_yet: "Ndiyo, yai bado halijatoka",
      within_5_days: "Ndiyo, yai lilitoka siku 5 zilizopita au chini ya hapo",
      over_5_days: "Ndiyo, yai lilitoka zaidi ya siku 5 zilizopita",
      unknown: "Hapana, haiwezi kukadiriwa kwa uhakika",
    },
    assault_STI_risk: {
      high: "Kubwa",
      low: "Ndogo",
    },
  },
  placeholders: {
    hours_since_intercourse: "Ingiza masaa",
    BMI: "Ingiza BMI (hiari)",
  },
  getResults: "Pata Matokeo",
  methods: {
    lng: "LNG 1.5 mg",
    upa: "UPA 30 mg",
    coc: "COC Yuzpe",
  },
  safety: {
    SAFE: "SALAMA",
    USE_WITH_CAUTION: "TUMIA KWA UANGALIFU",
    AVOID: "EPUKA",
  },
  eligibility: {
    ELIGIBLE: "Anastahili",
    PREFERRED: "Kidonge kinachopendekezwa",
    LESS_EFFECTIVE: "Si nzuri sana",
    NOT_INDICATED: "Haionyeshwi",
    NOT_RECOMMENDED: "Haipendekezwi",
  },
  dose: {
    lng: "1.5 mg dozi moja au 0.75 mg × dozi 2 zilizo na muda wa masaa 12",
    upa: "30 mg dozi moja",
    coc: "100 µg EE + 0.5 mg LNG × dozi 2 zilizo na muda wa masaa 12",
  },
  results: {
    mainTitle: "Matokeo ya Usalama wa Uzazi wa Mpango wa Dharura",
    subtitle: "Kulingana na WHO MEC toleo la 6, 2025. Inahusu Copper IUCD, LNG, UPA na COC.",
    notApplicableTitle: "Uzazi wa Mpango wa Dharura Hautumiki",
    notApplicableMessage:
      "Vidonge vya dharura haviwezi kutumika na Copper IUCD haipaswi kuwekwa (MEC 4) katika mimba iliyothibitishwa au inayoshukiwa. Ikiwa mimba inashukiwa tu, fanya kipimo cha mimba na utathmini tena.",
    recommendedOption: "Chaguo linalopendekezwa",
    alternativeOptions: "Chaguzi mbadala",
    mecByMethod: "MEC kwa njia",
    warnings: "Maonyo",
    doseInstructions: "Maagizo ya dozi",
    clinicalReminders: "Vikumbusho vya kliniki",
    goBack: "Rudi",
    recommendedUpa: "UPA 30 mg (kidonge chenye ufanisi zaidi ≤120h)",
    recommendedUpaShort: "UPA 30 mg",
    altLng: "LNG 1.5 mg",
    altCoc: "Njia ya COC Yuzpe",
    copperIUCDRecommended: "Copper IUCD (Cu-IUCD)",
    copperIUCDSummary: "Njia ya dharura yenye ufanisi zaidi (zaidi ya 99%). Inafanya kazi mara moja, haihitaji kinga ya ziada na inaendelea kuzuia mimba.",
    noRecommendation: "Hakuna pendekezo la kawaida",
    noMethodAvailable: "Hakuna njia ya dharura inayoweza kupendekezwa. Fanya kipimo cha mimba ikiwa hedhi ijayo itachelewa, na jadili njia ya kawaida ya uzazi wa mpango.",
    specialistOnly: "Muda wa vidonge vya dharura umepita. Copper IUCD kwa kawaida huepukwa katika hali hii na inahitaji tathmini ya mtaalamu kabla ya kufikiriwa.",
  },
  warnings: {
    breastfeeding:
      "Epuka kunyonyesha kwa siku 7 baada ya UPA. Onyesha na tupa maziwa ya matiti.",
    obesity:
      "Vidonge vya dharura vinaweza kuwa na ufanisi mdogo katika unene. Copper IUCD haiathiriwi na BMI.",
    cvd: "Tumia kwa uangalifu kwa sababu ya hatari ya CVD.",
    cyp3a4:
      "Viwango vya homoni vinaweza kupungua. Fikiria dozi mbili ya LNG (3 mg).",
    repeatEcp: "Matumizi yanayorudiwa yanaweza kusababisha uvujaji usio sawa.",
    sexualAssault:
      "Toa prophylaxis ya STI, toa HIV PEP, toa msaada wa kisaikolojia.",
    timeWindowExceeded:
      "Vidonge vya dharura havipendekezwi baada ya masaa 120.",
  },
  reminders: {
    noSTI: "ECP hazizuii STI",
    condomCounseling: "Pendekeza matumizi ya kondomu na ushauri wa uzazi wa mpango wa kawaida",
  },
  cuIUCD: {
    decision: {
      RECOMMENDED: "INAPENDEKEZWA",
      GENERALLY_AVOID: "EPUKA KWA KAWAIDA",
      DO_NOT_INSERT: "USIWEKE",
      OUTSIDE_WINDOW: "NJE YA MUDA",
    },
    explanation: {
      RECOMMENDED: "Hakuna hali ya kundi la 3 au 4 iliyoripotiwa (MEC 1–2). Inaweza kutumika baada ya ukaguzi ulio hapa chini.",
      GENERALLY_AVOID: "Tumia tu ikiwa njia mbadala hazifai na tathmini ya mtaalamu inaunga mkono.",
      DO_NOT_INSERT: "Hairuhusiwi. Tibu au chunguza hali iliyo hapa chini na utumie njia nyingine.",
      OUTSIDE_WINDOW: "Lazima iwekwe ndani ya masaa 120 baada ya ngono, au ndani ya siku 5 baada ya yai kutoka ikiwa muda huo umekadiriwa kwa uhakika.",
    },
    highSTIRisk: "Unyanyasaji wa kijinsia wenye hatari kubwa ya STI",
    name: "Copper IUCD (Cu-IUCD)",
    checksTitle: "Kabla ya kuweka",
    counsellingTitle: "Ushauri kuhusu Copper IUCD",
    checks: {
      timing: "Thibitisha muda wa ngono na kwamba kifaa kinawekwa ndani ya muda unaofaa",
      pregnancy: "Hakikisha kwa kiwango cha kuridhisha kuwa hakuna mimba",
      infection: "Tathmini PID ya sasa, uvimbe wa mlango wa kizazi na hatari ya STI",
      bleeding: "Chunguza kutokwa damu ukeni kusikoelezeka kunakotia shaka",
      screening: "Usicheleweshe kuweka kifaa kwa ajili ya uchunguzi wa kawaida wa STI ikiwa hakuna dalili za maambukizi",
      notExcluded: "Hali hizi hazizuii matumizi: kutowahi kujifungua, ujana, kunyonyesha, unene, shinikizo la damu, kisukari, historia ya mimba nje ya mfuko wa uzazi, PID ya zamani bila maambukizi ya sasa, upasuaji wa awali wa kujifungua, au VVU bila ugonjwa mkali au maambukizi ya sasa ya sehemu za siri",
    },
    counselling: {
      effective: "Ufanisi wa zaidi ya 99%, na inaendelea kuzuia mimba",
      bleeding: "Hedhi inaweza kuwa nzito au yenye maumivu zaidi",
      sti: "Haizuii STI wala VVU",
      removal: "Inaweza kuondolewa wakati wowote",
      ectopic: "Mimba ikitokea kifaa kikiwa ndani, tathmini haraka kama ni mimba nje ya mfuko wa uzazi",
    },
  },
};
