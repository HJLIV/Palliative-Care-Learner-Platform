export interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
  principle: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    question: "A patient mentions that the previous nurse told them something different about their medication schedule. How should you respond?",
    options: [
      "Let me clarify the correct schedule with the clinical team and get back to you",
      "The previous nurse was probably wrong, here's the right way",
      "I wasn't told about any changes to your schedule",
      "That nurse always makes mistakes with schedules"
    ],
    correct: 0,
    principle: "The Team Comes First"
  },
  {
    question: "You notice during your visit that the patient's prescription will run out in 3 days. What's the best approach?",
    options: [
      "Mention it to the patient so they can call their GP",
      "Make a note for the next nurse to handle",
      "Proactively contact the GP to arrange renewal before it runs out",
      "Wait until the patient asks about it"
    ],
    correct: 2,
    principle: "Anticipatory Excellence"
  },
  {
    question: "You arrive at a patient's home with visible stains on your uniform from your previous visit. What should you do?",
    options: [
      "Apologize and explain what happened at the previous visit",
      "Proceed normally as the patient won't notice",
      "This should never happen - immaculate presentation is non-negotiable",
      "Ask if you can borrow something to cover the stains"
    ],
    correct: 2,
    principle: "Immaculate Presentation"
  },
  {
    question: "You encounter a patient while shopping at the local grocery store. They wave and start walking towards you. What should you do?",
    options: [
      "Quickly turn away and pretend you didn't see them",
      "Wave back and acknowledge them warmly since they initiated contact",
      "Nod politely but avoid any conversation about their care",
      "Greet them but immediately start discussing their health status"
    ],
    correct: 1,
    principle: "Absolute Discretion"
  },
  {
    question: "You promised to call a patient at 2 PM but an emergency at another appointment means you'll be 30 minutes late. What should you do?",
    options: [
      "Call at 2:30 PM and apologize for the delay",
      "Call at 1:45 PM to inform them of the delay and new time",
      "Send a text message at 2 PM explaining you're running late",
      "Call the next day and explain what happened"
    ],
    correct: 1,
    principle: "Uncompromising Reliability"
  },
  {
    question: "A patient asks about their test results but seems confused by the medical terminology. How should you respond?",
    options: [
      "Use the exact medical terms so they learn the proper language",
      "Tell them to ask their doctor to explain it properly",
      "Explain in clear, accessible language and confirm their understanding",
      "Give them a pamphlet to read about it"
    ],
    correct: 2,
    principle: "Perfect Communication"
  },
  {
    question: "You need to set up medical equipment in a patient's living room, but they're watching their favorite TV program. What should you do?",
    options: [
      "Quietly set up around them without disturbing the program",
      "Ask them to turn off the TV so you can concentrate",
      "Set up in another room even if it's less convenient for the procedure",
      "Ask if they'd prefer you to wait until the program ends or if another location works better"
    ],
    correct: 3,
    principle: "Sovereign Territory Respect"
  },
  {
    question: "A patient is upset because the pharmacy didn't deliver their medication as expected. How should you respond?",
    options: [
      "That's really frustrating, pharmacies can be unreliable sometimes",
      "You'll need to call them yourself to sort this out",
      "I'll contact the pharmacy directly and resolve this for you",
      "This isn't really our responsibility, but I can give you the pharmacy number"
    ],
    correct: 2,
    principle: "Ownership of Outcomes"
  },
  {
    question: "You're taking over care from a colleague who has been working with this patient for months. The patient mentions they really miss how the previous nurse used to bring them tea. What should you do?",
    options: [
      "Explain that every nurse has their own approach",
      "Note this preference and continue bringing tea in the same way",
      "Ask the patient to understand that you do things differently",
      "Tell them the previous nurse probably shouldn't have been doing that"
    ],
    correct: 1,
    principle: "Flawless Transitions"
  },
  {
    question: "During a routine visit, you notice the patient seems particularly down and mentions today would have been their late spouse's birthday. What's the best response?",
    options: [
      "Focus on the medical tasks and avoid personal topics",
      "Acknowledge the significance of the day and spend a few extra minutes listening",
      "Suggest they call a family member to talk about it",
      "Quickly change the subject to something more positive"
    ],
    correct: 1,
    principle: "Beyond Expectations"
  },
  {
    question: "Which statement best represents the 'Team Comes First' principle?",
    options: [
      "Always support your colleagues even when they make mistakes",
      "Present a unified front while addressing issues privately",
      "Never admit when you don't know something",
      "Put team needs before patient needs"
    ],
    correct: 1,
    principle: "The Team Comes First"
  },
  {
    question: "What does 'Anticipatory Excellence' primarily focus on?",
    options: [
      "Responding quickly when problems arise",
      "Following protocols exactly as written",
      "Identifying and addressing needs before they become requests",
      "Anticipating when your shift will end"
    ],
    correct: 2,
    principle: "Anticipatory Excellence"
  },
  {
    question: "In the context of 'Absolute Discretion', what should you consider when parking your car for a home visit?",
    options: [
      "Only where it's most convenient for you",
      "The privacy implications of where you park",
      "Whether the patient has a good view of your car",
      "If the car is blocking traffic"
    ],
    correct: 1,
    principle: "Absolute Discretion"
  },
  {
    question: "What is the key difference between basic reliability and 'Uncompromising Reliability'?",
    options: [
      "Basic reliability is about being on time, uncompromising reliability includes proactive communication",
      "There is no difference, they mean the same thing",
      "Uncompromising reliability only applies to clinical tasks",
      "Basic reliability is sufficient for healthcare"
    ],
    correct: 0,
    principle: "Uncompromising Reliability"
  },
  {
    question: "A patient's family member overhears you discussing care details. According to 'Absolute Discretion', what should you consider?",
    options: [
      "Family members can hear anything about the patient",
      "Only discuss care when you're certain the patient has consented to family involvement",
      "Family members should leave the room during all care discussions",
      "It doesn't matter as long as you're in the patient's home"
    ],
    correct: 1,
    principle: "Absolute Discretion"
  }
];
