export const modules = [
  {
    id: 1,
    title: "Introduction to Workplace Safety",
    duration: "12:40",
    desc: "Foundations of safety culture, risk awareness, and regulatory compliance in modern workplaces.",
    videoLabel: "Module 1 — Introduction Overview",
    transcript: `Welcome to Module 1: Introduction to Workplace Safety. In this session, we will explore the foundational principles that govern workplace safety across industries. Safety in the workplace is not just a regulatory requirement — it is a culture that must be nurtured at every level of an organization.

We'll examine the key legislation including OSHA standards, ISO 45001, and local compliance frameworks. Understanding your rights and responsibilities as both an employer and employee is crucial. Research shows that organizations with strong safety cultures experience 70% fewer incidents annually.

This module sets the stage for everything that follows. Pay close attention to the terminology and frameworks introduced here, as they will be referenced throughout the course. By the end of this session, you should be able to identify hazard categories, understand reporting obligations, and describe the pillars of a safety management system.

The history of workplace safety regulation stretches back to the Industrial Revolution, when mechanized factories created unprecedented risks for workers. Today, modern safety management is a sophisticated discipline combining engineering, behavioral science, and organizational theory to create environments where people can work without fear of harm.`,
    questions: [
      {
        q: "Which international standard governs Occupational Health and Safety Management Systems?",
        opts: ["ISO 9001", "ISO 14001", "ISO 45001", "ISO 27001"],
        ans: 2,
        exp: "ISO 45001 is the international standard specifically for OH&S management systems, replacing OHSAS 18001.",
      },
      {
        q: "What is the primary purpose of a Safety Management System (SMS)?",
        opts: ["Reduce operational costs", "Systematically manage safety risks", "Improve employee productivity", "Meet legal documentation requirements"],
        ans: 1,
        exp: "An SMS provides a systematic approach to managing safety, including the necessary organizational structures, accountabilities, policies and procedures.",
      },
      {
        q: "According to research cited, organizations with strong safety cultures see how many fewer incidents?",
        opts: ["30%", "50%", "70%", "90%"],
        ans: 2,
        exp: "The module states organizations with strong safety cultures experience 70% fewer incidents annually.",
      },
    ],
  },
  {
    id: 2,
    title: "Hazard Identification & Risk Assessment",
    duration: "18:05",
    desc: "Learn to identify, evaluate, and prioritize workplace hazards using proven risk assessment frameworks.",
    videoLabel: "Module 2 — Risk Assessment Deep Dive",
    transcript: `Module 2 focuses on Hazard Identification and Risk Assessment — arguably the most critical skills in any safety professional's toolkit. A hazard is any source of potential damage, harm, or adverse health effects. Risk, however, is the probability of harm occurring combined with the severity of its consequences.

We will walk through the hierarchy of controls: Elimination, Substitution, Engineering Controls, Administrative Controls, and Personal Protective Equipment (PPE). This hierarchy guides how we prioritize interventions when hazards are identified.

The risk assessment matrix is a core tool. By plotting likelihood against severity on a 5x5 grid, teams can categorize risks as low, medium, high, or critical — enabling proportionate responses. We will practice this with real-world case studies including construction site fall risks, chemical exposure in laboratories, and ergonomic hazards in office environments.

Understanding how to quantify risk allows organizations to allocate resources effectively. Not every hazard can be eliminated immediately, so risk prioritization ensures that the most serious threats to workers receive attention first.`,
    questions: [
      {
        q: "In the hierarchy of controls, which is the most effective control measure?",
        opts: ["Personal Protective Equipment", "Administrative Controls", "Engineering Controls", "Elimination"],
        ans: 3,
        exp: "Elimination removes the hazard entirely and is the most effective control measure. PPE is considered the last line of defense.",
      },
      {
        q: "What does a risk assessment matrix plot?",
        opts: ["Cost vs benefit", "Likelihood vs severity", "Frequency vs duration", "Hazard type vs industry"],
        ans: 1,
        exp: "A risk assessment matrix plots the likelihood of a hazard occurring against the severity of the potential consequences.",
      },
      {
        q: "Which of the following is an example of an Engineering Control?",
        opts: ["Safety training sessions", "Rotating workers to limit exposure", "Installing machine guards", "Wearing safety gloves"],
        ans: 2,
        exp: "Machine guards are physical barriers that protect workers — this is an engineering control. PPE like gloves are the last resort.",
      },
    ],
  },
  {
    id: 3,
    title: "Emergency Response Procedures",
    duration: "14:22",
    desc: "Protocols for fire evacuation, medical emergencies, and crisis communication in the workplace.",
    videoLabel: "Module 3 — Emergency Protocols",
    transcript: `Emergency preparedness is not about expecting the worst — it is about being ready to respond effectively when the unexpected happens. Module 3 covers Emergency Response Procedures with a focus on practical, actionable protocols.

We begin with fire emergencies: understanding evacuation routes, assembly points, fire classification systems (Class A through K), and proper use of fire extinguishers. The R.A.C.E. and P.A.S.S. mnemonics are introduced as memory aids for emergency action.

Medical emergencies are addressed next: recognizing signs of cardiac arrest, stroke, and severe allergic reactions. CPR procedures and AED (Automated External Defibrillator) operation are covered along with documentation requirements after an incident.

Finally, crisis communication — how to alert emergency services, communicate with employees during lockdowns, and interface with media or external authorities — rounds out this module. Every employee should know their role in an emergency before an emergency occurs.`,
    questions: [
      {
        q: "What does the 'P' in the P.A.S.S. mnemonic for fire extinguisher use stand for?",
        opts: ["Press", "Pull", "Push", "Position"],
        ans: 1,
        exp: "P.A.S.S. stands for Pull the pin, Aim at the base, Squeeze the handle, and Sweep side to side.",
      },
      {
        q: "What does R.A.C.E. stand for in fire emergency protocols?",
        opts: ["Run, Alert, Call, Evacuate", "Rescue, Alarm, Confine, Extinguish", "Report, Assess, Contain, Escape", "React, Alert, Control, Exit"],
        ans: 1,
        exp: "R.A.C.E. = Rescue anyone in immediate danger, Alarm by pulling the fire alarm, Confine by closing doors, Extinguish if safe to do so.",
      },
      {
        q: "Which device is used to restore normal heart rhythm in a cardiac arrest victim?",
        opts: ["Blood pressure monitor", "Pulse oximeter", "AED (Automated External Defibrillator)", "Stethoscope"],
        ans: 2,
        exp: "An AED delivers an electric shock to restore normal heart rhythm and is designed for use by non-medical personnel.",
      },
    ],
  },
  {
    id: 4,
    title: "Chemical Safety & MSDS",
    duration: "16:50",
    desc: "Understanding Material Safety Data Sheets, chemical classifications, and safe handling procedures.",
    videoLabel: "Module 4 — Chemical Handling",
    transcript: `Chemicals are present in virtually every workplace — from cleaning agents in offices to complex reagents in laboratories. Module 4 equips you with the knowledge to handle, store, and dispose of chemical substances safely.

Material Safety Data Sheets (MSDS), now standardized as Safety Data Sheets (SDS) under the Globally Harmonized System (GHS), are the primary reference documents for chemical safety information. We will learn how to read and interpret each of the 16 sections of an SDS.

GHS pictograms and hazard classifications are covered extensively — from flammability and corrosivity to environmental hazards and acute toxicity. Proper labeling requirements under GHS are mandatory for all hazardous chemical containers.

Storage segregation principles ensure that incompatible chemicals are never stored together. This module includes case studies of incidents caused by improper storage, such as the mixing of oxidizers with flammables — an error with potentially catastrophic consequences.`,
    questions: [
      {
        q: "How many sections does a standardized Safety Data Sheet (SDS) contain under GHS?",
        opts: ["8", "12", "16", "20"],
        ans: 2,
        exp: "Under the GHS standard, Safety Data Sheets are standardized with exactly 16 sections covering all aspects of chemical safety.",
      },
      {
        q: "What does GHS stand for?",
        opts: ["General Hazard System", "Globally Harmonized System", "Government Health Standards", "General Health and Safety"],
        ans: 1,
        exp: "GHS stands for Globally Harmonized System of Classification and Labelling of Chemicals, developed by the UN.",
      },
      {
        q: "Which GHS pictogram indicates a flammable substance?",
        opts: ["Skull and crossbones", "Flame symbol", "Exclamation mark", "Health hazard"],
        ans: 1,
        exp: "The flame pictogram is used for flammable substances under GHS classification.",
      },
    ],
  },
  {
    id: 5,
    title: "Ergonomics & Manual Handling",
    duration: "11:15",
    desc: "Preventing musculoskeletal disorders through proper ergonomics, posture, and lifting techniques.",
    videoLabel: "Module 5 — Ergonomics in Practice",
    transcript: `Musculoskeletal disorders (MSDs) are among the most common and costly workplace injuries globally. Module 5 addresses how ergonomic principles and proper manual handling techniques significantly reduce this risk.

Ergonomics is the science of designing the job, equipment, and environment to fit the worker. Key risk factors include awkward postures, repetitive motions, forceful exertions, contact stress, and vibration.

For office environments, we examine workstation setup: monitor height and distance, chair adjustments, keyboard and mouse positioning, and the 20-20-20 rule for eye strain prevention. For manual labor environments, we cover the correct kinetic lifting technique: feet shoulder-width apart, back straight, bend at the knees, hold load close to the body, and pivot with your feet rather than twisting the spine.

Risk assessment tools specific to ergonomics, including REBA and RULA scoring, are introduced as systematic evaluation methods that enable trained assessors to quantify postural risk and prioritize corrective interventions.`,
    questions: [
      {
        q: "What does the '20-20-20 rule' help prevent in office environments?",
        opts: ["Back pain", "Carpal tunnel syndrome", "Eye strain", "Neck strain"],
        ans: 2,
        exp: "The 20-20-20 rule: every 20 minutes, look at something 20 feet away for 20 seconds — reduces digital eye strain.",
      },
      {
        q: "When lifting a heavy object, which of these is correct?",
        opts: ["Bend at the waist, keep legs straight", "Bend at the knees, keep back straight", "Twist your spine to position the load", "Hold the load away from your body"],
        ans: 1,
        exp: "The kinetic lifting technique requires bending at the knees, keeping the back straight, and holding the load close to the body.",
      },
      {
        q: "REBA and RULA are tools used for which type of assessment?",
        opts: ["Chemical risk assessment", "Ergonomic risk assessment", "Fire hazard assessment", "Noise level assessment"],
        ans: 1,
        exp: "REBA (Rapid Entire Body Assessment) and RULA (Rapid Upper Limb Assessment) are ergonomic posture risk tools.",
      },
    ],
  },
  {
    id: 6,
    title: "Mental Health & Wellbeing",
    duration: "13:30",
    desc: "Addressing workplace stress, psychological safety, and strategies for supporting employee mental health.",
    videoLabel: "Module 6 — Psychological Safety",
    transcript: `Workplace mental health has become one of the defining challenges of the modern work environment. Module 6 acknowledges that safety is not purely physical — psychological wellbeing is equally important and legally recognized in most jurisdictions.

We examine the primary causes of workplace stress: workload, lack of control, poor relationships, role ambiguity, and organizational change. The Health and Safety Executive (HSE) Management Standards provide a framework for tackling work-related stress systematically.

Psychological safety — the belief that one can speak up, ask questions, or report concerns without fear of punishment — is identified as the foundation of high-performing, safe teams. Google's Project Aristotle identified it as the single most important factor in team effectiveness.

Practical tools covered include Employee Assistance Programs (EAPs), Mental Health First Aid training, resilience-building techniques, and creating a culture of openness. Managers' roles in early identification of distress signals and supportive conversations are explored in depth.`,
    questions: [
      {
        q: "What concept did Google's Project Aristotle identify as the most critical factor for team effectiveness?",
        opts: ["Clear role definitions", "Psychological safety", "Competitive salaries", "Flexible working hours"],
        ans: 1,
        exp: "Project Aristotle found psychological safety — feeling safe to take risks and be vulnerable — was the top predictor of team effectiveness.",
      },
      {
        q: "Which organization provides the Management Standards framework for work-related stress?",
        opts: ["WHO", "ISO", "HSE (Health and Safety Executive)", "OSHA"],
        ans: 2,
        exp: "The UK's Health and Safety Executive (HSE) developed the Management Standards approach to address work-related stress.",
      },
      {
        q: "EAP in the context of workplace wellbeing stands for?",
        opts: ["Emergency Action Plan", "Employee Assistance Program", "Environmental Assessment Process", "Ergonomic Analysis Protocol"],
        ans: 1,
        exp: "Employee Assistance Programs (EAPs) are confidential support services provided by employers to help employees with personal and professional issues.",
      },
    ],
  },
  {
    id: 7,
    title: "Safety Culture & Continuous Improvement",
    duration: "15:45",
    desc: "Building a sustainable safety culture, leading indicators, and continuous improvement methodologies.",
    videoLabel: "Module 7 — Building Safety Culture",
    transcript: `The final module brings everything together under the umbrella of Safety Culture and Continuous Improvement. A true safety culture is one where safe behavior is intrinsically motivated — not driven by fear of punishment or regulatory compliance alone.

We explore the Safety Culture Maturity Model, which describes five levels: Pathological, Reactive, Calculative, Proactive, and Generative. The goal for any organization is to progress toward Generative — where safety is "how we do business around here."

Key performance indicators in safety fall into two categories: lagging indicators (incidents, injuries, near-misses after the fact) and leading indicators (safety observations, training completion, hazard reports — predictive measures). Relying solely on lagging indicators is like driving by looking in the rearview mirror.

Continuous improvement methodologies — Plan-Do-Check-Act (PDCA), Kaizen events, and Root Cause Analysis (using the 5 Whys and Fishbone diagrams) — are presented as systematic tools for advancing safety performance over time.`,
    questions: [
      {
        q: "In the Safety Culture Maturity Model, which is the highest level of maturity?",
        opts: ["Proactive", "Reactive", "Generative", "Calculative"],
        ans: 2,
        exp: "The Generative level is the highest in the Safety Culture Maturity Model, where safety is deeply embedded in how the organization operates.",
      },
      {
        q: "Which of the following is a 'leading indicator' in safety performance measurement?",
        opts: ["Number of lost-time injuries", "Workers' compensation costs", "Number of safety observations submitted", "Accident frequency rate"],
        ans: 2,
        exp: "Leading indicators are predictive measures like safety observations, near-miss reports, and training completion rates.",
      },
      {
        q: "The '5 Whys' technique is used in which safety methodology?",
        opts: ["Job Safety Analysis", "Root Cause Analysis", "Hazard and Operability Study", "Safety Case Review"],
        ans: 1,
        exp: "The 5 Whys is a root cause analysis technique where you ask 'why' repeatedly to trace an incident back to its fundamental cause.",
      },
    ],
  },
];
