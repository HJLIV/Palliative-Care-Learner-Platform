export interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
  principle: string;
  explanation: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    question: "According to the General Medical Council definition, people are 'approaching the end of life' when they are likely to die within:",
    options: [
      "The next 6 months",
      "The next 12 months", 
      "The next 18 months",
      "The next 2 years"
    ],
    correct: 1,
    principle: "End of Life Care Definition",
    explanation: "The GMC defines 'approaching the end of life' as likely to die within the next 12 months, including those with advanced progressive conditions or at risk of sudden deterioration."
  },
  {
    question: "The 'Surprise Question' used for identifying patients nearing end of life is:",
    options: [
      "Would you be surprised if this patient lived for another year?",
      "Would you be surprised if this patient were to die in the next few months, weeks, days?",
      "Would you be surprised if this patient's condition improved?",
      "Would you be surprised if this patient needed palliative care?"
    ],
    correct: 1,
    principle: "Early Identification",
    explanation: "The Surprise Question helps clinicians identify patients who may benefit from palliative care by considering their intuitive assessment of prognosis."
  },
  {
    question: "According to the WHO analgesic ladder, what is the first-line strong opioid for severe pain?",
    options: [
      "Fentanyl",
      "Oxycodone", 
      "Morphine",
      "Tramadol"
    ],
    correct: 2,
    principle: "Pain Management",
    explanation: "Morphine remains the gold standard first-line strong opioid for severe pain in palliative care, with other opioids considered when morphine is not tolerated."
  },
  {
    question: "What percentage of patients experience nausea when starting morphine?",
    options: [
      "25%",
      "50%",
      "75%", 
      "90%"
    ],
    correct: 1,
    principle: "Opioid Side Effects",
    explanation: "Approximately 50% of patients experience nausea when starting morphine, which is usually transient and improves within 5-7 days with appropriate anti-emetic therapy."
  },
  {
    question: "The dose for breakthrough pain should typically be what fraction of the total 24-hour opioid dose?",
    options: [
      "1/12 to 1/8",
      "1/10 to 1/6",
      "1/8 to 1/4",
      "1/6 to 1/3"
    ],
    correct: 1,
    principle: "Breakthrough Pain Management",
    explanation: "The breakthrough pain dose should be 1/10 to 1/6 of the total 24-hour dose, available every 2-4 hours as required (up to hourly in severe pain)."
  },
  {
    question: "Neuropathic pain is characterised by which of the following descriptions?",
    options: [
      "Dull, aching, well-localised pain",
      "Burning, shooting, electric shock-like pain",
      "Cramping, poorly localised visceral pain",
      "Throbbing, pulsating headache-like pain"
    ],
    correct: 1,
    principle: "Pain Types",
    explanation: "Neuropathic pain results from nerve damage and typically presents as burning, shooting, or electric shock-like sensations, often following dermatomal distributions."
  },
  {
    question: "Which medication is first-line treatment for neuropathic pain in adults?",
    options: [
      "Morphine",
      "Paracetamol",
      "Gabapentin or pregabalin",
      "Ibuprofen"
    ],
    correct: 2,
    principle: "Neuropathic Pain Treatment",
    explanation: "NICE guidelines recommend offering gabapentin, pregabalin, amitriptyline, or duloxetine as first-line treatments for neuropathic pain in non-specialist settings."
  },
  {
    question: "What is the conversion ratio when switching from oral morphine to subcutaneous morphine?",
    options: [
      "2:1 (halve the dose)",
      "1.5:1 (divide by 1.5)", 
      "3:1 (divide by 3)",
      "1:1 (same dose)"
    ],
    correct: 1,
    principle: "Opioid Conversion",
    explanation: "When converting from oral to subcutaneous morphine, divide the oral dose by 2 (or use a 2:1 ratio) due to improved bioavailability of the subcutaneous route."
  },
  {
    question: "In the SPIKES framework for breaking bad news, what does the 'P' stand for?",
    options: [
      "Permission",
      "Perception",
      "Preparation", 
      "Prognosis"
    ],
    correct: 1,
    principle: "Communication Skills",
    explanation: "In SPIKES, 'P' stands for Perception - finding out what the patient already knows or suspects about their condition before sharing new information."
  },
  {
    question: "Which of the following is NOT one of the five principles of the Mental Capacity Act?",
    options: [
      "Presumption of capacity",
      "Right to make unwise decisions",
      "Best interests if lacking capacity",
      "Always involve family in decisions"
    ],
    correct: 3,
    principle: "Mental Capacity",
    explanation: "The five principles are: presumption of capacity, right to make unwise decisions, maximise decision-making, best interests, and least restrictive option. Family involvement is not automatic."
  },
  {
    question: "For anticipatory prescribing in the last days of life, what is the recommended subcutaneous dose of morphine for pain?",
    options: [
      "1-2.5mg PRN 1-hourly",
      "2.5-5mg PRN 1-hourly",
      "5-10mg PRN 1-hourly",
      "10-15mg PRN 1-hourly"
    ],
    correct: 1,
    principle: "End of Life Prescribing",
    explanation: "Anticipatory prescribing guidelines recommend morphine 2.5-5mg subcutaneously PRN 1-hourly for pain in the last days of life."
  },
  {
    question: "Which medication is recommended for respiratory secretions in dying patients?",
    options: [
      "Morphine",
      "Midazolam",
      "Hyoscine butylbromide",
      "Haloperidol"
    ],
    correct: 2,
    principle: "Respiratory Secretions",
    explanation: "Hyoscine butylbromide 20mg subcutaneously PRN 1-hourly is the recommended first-line treatment for respiratory secretions in dying patients."
  },
  {
    question: "What is the recommended first-line laxative to prescribe with opioids?",
    options: [
      "Lactulose",
      "Movicol",
      "Senna",
      "Docusate"
    ],
    correct: 2,
    principle: "Constipation Prevention",
    explanation: "Senna (stimulant laxative) is typically recommended as first-line prevention for opioid-induced constipation, often combined with a softener like docusate."
  },
  {
    question: "In advance care planning, what does DNACPR stand for?",
    options: [
      "Do Not Allow Cardiopulmonary Resuscitation",
      "Do Not Attempt Cardiopulmonary Resuscitation",
      "Do Not Apply Cardiopulmonary Resuscitation",
      "Do Not Activate Cardiopulmonary Resuscitation"
    ],
    correct: 1,
    principle: "Advance Care Planning",
    explanation: "DNACPR stands for 'Do Not Attempt Cardiopulmonary Resuscitation' - a specific medical decision about CPR, not a blanket treatment limitation."
  },
  {
    question: "Which of the following is a normal grief response that does NOT typically require professional intervention?",
    options: [
      "Intense grief persisting beyond 18 months",
      "Sadness and difficulty concentrating for 6 months after bereavement",
      "Suicidal ideation 3 months after loss",
      "Complete inability to accept the death after 12 months"
    ],
    correct: 1,
    principle: "Normal Grief",
    explanation: "Sadness, difficulty concentrating, and other grief symptoms for 6 months are part of normal grief. Concern arises when intense grief persists beyond 12 months with significant functional impairment."
  },
  {
    question: "What is the minimum pass mark for this palliative care competency assessment?",
    options: [
      "70%",
      "75%",
      "80%",
      "85%"
    ],
    correct: 2,
    principle: "Assessment Standards",
    explanation: "The competency assessment requires an 80% pass mark to ensure healthcare providers have comprehensive understanding of palliative care principles before certification."
  },
  {
    question: "When should breakthrough pain medication typically be available for administration?",
    options: [
      "Every 6 hours as required",
      "Every 4 hours as required", 
      "Every 2-4 hours as required",
      "Once daily as required"
    ],
    correct: 2,
    principle: "Pain Management Timing",
    explanation: "Breakthrough pain medication should typically be available every 2-4 hours as required, or up to hourly in severe pain or last days of life."
  },
  {
    question: "Which assessment tool can be used to evaluate spiritual needs in palliative care?",
    options: [
      "PQRST",
      "HOPE",
      "SPIKES",
      "MUST"
    ],
    correct: 1,
    principle: "Spiritual Assessment",
    explanation: "HOPE is a spiritual assessment tool identifying sources of Hope, Organised religion, Personal spirituality/Practices, and Effects on medical care."
  },
  {
    question: "What is the typical onset time for analgesia with immediate-release oral morphine?",
    options: [
      "5-10 minutes",
      "20-30 minutes",
      "45-60 minutes",
      "90-120 minutes"
    ],
    correct: 1,
    principle: "Morphine Pharmacokinetics",
    explanation: "Immediate-release oral morphine typically has an onset of analgesia within 20-30 minutes, with peak effects at 60-90 minutes and duration of 3-6 hours."
  },
  {
    question: "Which of the following represents the correct approach to total pain in palliative care?",
    options: [
      "Focus only on physical pain relief",
      "Address physical, psychological, social, and spiritual dimensions",
      "Prioritize psychological support over pain medication",
      "Treat only the primary disease causing pain"
    ],
    correct: 1,
    principle: "Holistic Pain Management",
    explanation: "Total pain encompasses physical, psychological, social, and spiritual dimensions of suffering, requiring comprehensive multi-professional assessment and intervention."
  }
];