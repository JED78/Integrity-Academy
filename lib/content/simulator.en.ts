export type SimulatorOption = {
  id: string;
  text: string;
  nextNodeId: string | null;
  feedback: string;
  scoreImpact: number;
};

export type SimulatorNode = {
  id: string;
  title: string;
  description: string;
  options: SimulatorOption[];
  isEnding: boolean;
};

export type SimulatorScenario = {
  id: string;
  title: string;
  description: string;
  moduleId: string;
  moduleTitle: string;
  startNodeId: string;
  nodes: SimulatorNode[];
};

export const SIMULATOR_SCENARIOS_EN: SimulatorScenario[] = [
  {
    id: "sim-01",
    title: "The supplier's gift",
    description: "An important supplier offers you a high-value watch as \"thanks\" for the business relationship. You must decide what to do.",
    moduleId: "IA-MOD-05",
    moduleTitle: "Gifts, hospitality and courtesies",
    startNodeId: "sim-01-a",
    nodes: [
      {
        id: "sim-01-a",
        title: "The offer",
        description: "During a meeting with the supplier, they hand you a branded watch worth approximately 500 euros, saying it is a gesture of thanks for continuing to work together.",
        options: [
          {
            id: "sim-01-a-1",
            text: "Accept the watch and thank the supplier",
            nextNodeId: "sim-01-b",
            feedback: "Incorrect. Accepting high-value gifts can be seen as an attempt to influence and violates the gift policy.",
            scoreImpact: -10,
          },
          {
            id: "sim-01-a-2",
            text: "Politely decline and explain the policy",
            nextNodeId: "sim-01-c",
            feedback: "Correct. Declining gifts that exceed the permitted threshold is the appropriate action under the gifts and hospitality policy.",
            scoreImpact: 10,
          },
          {
            id: "sim-01-a-3",
            text: "Accept it but declare it to the ethics department",
            nextNodeId: "sim-01-d",
            feedback: "Partially correct. Declaring it is better than hiding it, but the policy states that high-value gifts should not be accepted.",
            scoreImpact: 0,
          },
        ],
        isEnding: false,
      },
      {
        id: "sim-01-b",
        title: "Consequences",
        description: "You accepted the watch. A few weeks later, the supplier requests preferential treatment in a tender, implying you owe them a favor for the gift.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-01-c",
        title: "Supplier's response",
        description: "You declined the gift explaining the policy. The supplier understands the position and the business relationship continues professionally and transparently.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-01-d",
        title: "Declaration",
        description: "You accepted the watch but declared it. The ethics department tells you to return it and that in the future you should not accept gifts of this value.",
        options: [],
        isEnding: true,
      },
    ],
  },
  {
    id: "sim-02",
    title: "The report with missing data",
    description: "Your supervisor asks you to sign a financial report missing a mandatory check, arguing there is a tight deadline.",
    moduleId: "IA-MOD-10",
    moduleTitle: "Financial controls and records",
    startNodeId: "sim-02-a",
    nodes: [
      {
        id: "sim-02-a",
        title: "Supervisor pressure",
        description: "Your supervisor hands you a report to sign today, but you notice a mandatory check is missing. They say \"the deadline is what matters\".",
        options: [
          {
            id: "sim-02-a-1",
            text: "Sign the report to meet the deadline",
            nextNodeId: "sim-02-b",
            feedback: "Incorrect. Signing a report with incomplete or falsified data constitutes a serious offense and may have legal consequences.",
            scoreImpact: -15,
          },
          {
            id: "sim-02-a-2",
            text: "Refuse to sign and explain what is missing",
            nextNodeId: "sim-02-c",
            feedback: "Correct. You must not sign incomplete documentation. Explain what control is missing and request a realistic date.",
            scoreImpact: 10,
          },
          {
            id: "sim-02-a-3",
            text: "Sign with a footnote saying the check is missing",
            nextNodeId: "sim-02-d",
            feedback: "Partially correct. Although you identify the problem, signing an incomplete report is still an irregularity.",
            scoreImpact: -5,
          },
        ],
        isEnding: false,
      },
      {
        id: "sim-02-b",
        title: "Audit",
        description: "During an internal audit it is discovered that the report lacked the mandatory check. Your signature appears as responsible for the document.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-02-c",
        title: "Resolution",
        description: "You explained to the supervisor what control was missing. A new delivery date is agreed and the report is completed correctly before signing.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-02-d",
        title: "Warning",
        description: "The report is processed with your note, but the finance team rejects it for not meeting mandatory controls. You are asked to repeat the process correctly.",
        options: [],
        isEnding: true,
      },
    ],
  },
  {
    id: "sim-03",
    title: "Unauthorized access",
    description: "A colleague from another department asks for your system access credentials because they \"forgot theirs\" and need to finish an urgent task.",
    moduleId: "IA-MOD-06",
    moduleTitle: "Confidential information and data",
    startNodeId: "sim-03-a",
    nodes: [
      {
        id: "sim-03-a",
        title: "Colleague's request",
        description: "A colleague from another department asks you by message to lend them your credentials to access the customer system, claiming urgency.",
        options: [
          {
            id: "sim-03-a-1",
            text: "Share credentials due to urgency",
            nextNodeId: "sim-03-b",
            feedback: "Incorrect. Sharing credentials violates security policy and allows unauthorized access to confidential data.",
            scoreImpact: -15,
          },
          {
            id: "sim-03-a-2",
            text: "Refuse and offer alternative help",
            nextNodeId: "sim-03-c",
            feedback: "Correct. Credentials are personal and non-transferable. You must refuse and offer alternatives, such as contacting IT support.",
            scoreImpact: 10,
          },
          {
            id: "sim-03-a-3",
            text: "Write credentials on paper and leave it on their desk",
            nextNodeId: "sim-03-d",
            feedback: "Incorrect. Leaving credentials written down is just as unsafe as sharing them directly.",
            scoreImpact: -10,
          },
        ],
        isEnding: false,
      },
      {
        id: "sim-03-b",
        title: "Data breach",
        description: "By accessing with your credentials, the colleague consults customer information that does not belong to them. Unauthorized access is detected in system logs.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-03-c",
        title: "Appropriate solution",
        description: "You denied access and suggested they contact IT support to reset their credentials. The problem is resolved securely.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-03-d",
        title: "Exposed credentials",
        description: "The paper with credentials is found by another person, who accesses the system before passwords can be changed.",
        options: [],
        isEnding: true,
      },
    ],
  },
  {
    id: "sim-04",
    title: "The bribe to expedite a procedure",
    description: "A public official suggests that a \"small extra payment\" would speed up the approval of a license your company urgently needs.",
    moduleId: "IA-MOD-16",
    moduleTitle: "Relations with governments and public sector",
    startNodeId: "sim-04-a",
    nodes: [
      {
        id: "sim-04-a",
        title: "The official's request",
        description: "During a meeting to manage a license, the official mentions informally that an additional payment could \"unlock\" the process more quickly.",
        options: [
          {
            id: "sim-04-a-1",
            text: "Accept and make the payment to avoid losing time",
            nextNodeId: "sim-04-b",
            feedback: "Incorrect. Facilitation payments are bribes and are prohibited by anti-corruption policy and law.",
            scoreImpact: -15,
          },
          {
            id: "sim-04-a-2",
            text: "Refuse and explain that the company does not make undue payments",
            nextNodeId: "sim-04-c",
            feedback: "Correct. No undue payment should be made. Report to the compliance officer and document the incident.",
            scoreImpact: 10,
          },
          {
            id: "sim-04-a-3",
            text: "Consult with the legal department before deciding",
            nextNodeId: "sim-04-d",
            feedback: "Partially correct. Consulting is good, but the immediate response must be a clear refusal of any undue payment.",
            scoreImpact: 0,
          },
        ],
        isEnding: false,
      },
      {
        id: "sim-04-b",
        title: "Consequences",
        description: "The payment was made, but the process did not speed up. Later, an internal audit discovers the unrecorded payment and a disciplinary and legal process is opened.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-04-c",
        title: "Resolution",
        description: "You rejected the payment and reported the incident. The license process continues through official channels and the company maintains its integrity.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-04-d",
        title: "Legal response",
        description: "The legal department confirms that no payment can be made. The official is informed that the company complies with all anti-corruption laws.",
        options: [],
        isEnding: true,
      },
    ],
  },
  {
    id: "sim-05",
    title: "Conflict of interest in contracting",
    description: "You are part of the committee evaluating suppliers for a project. One of the candidates is owned by a close relative.",
    moduleId: "IA-MOD-03",
    moduleTitle: "Conflicts of interest",
    startNodeId: "sim-05-a",
    nodes: [
      {
        id: "sim-05-a",
        title: "The relative appears",
        description: "While reviewing proposals, you recognize that one of the candidate companies belongs to a close relative. You have not declared it yet.",
        options: [
          {
            id: "sim-05-a-1",
            text: "Say nothing and participate in the evaluation normally",
            nextNodeId: "sim-05-b",
            feedback: "Incorrect. You must declare the conflict and step aside from the process to ensure impartiality.",
            scoreImpact: -15,
          },
          {
            id: "sim-05-a-2",
            text: "Declare the conflict and step aside from the evaluation",
            nextNodeId: "sim-05-c",
            feedback: "Correct. Declaring the conflict of interest and abstaining is the ethical and required action under the policy.",
            scoreImpact: 10,
          },
          {
            id: "sim-05-a-3",
            text: "Inform only verbally to the committee but keep participating",
            nextNodeId: "sim-05-d",
            feedback: "Partially correct. Informing verbally is not enough; you must formally step aside from the decision-making process.",
            scoreImpact: -5,
          },
        ],
        isEnding: false,
      },
      {
        id: "sim-05-b",
        title: "Internal audit",
        description: "It is discovered that you participated in the evaluation of a supplier linked to a relative without declaring it. An investigation into undeclared conflict of interest is opened.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-05-c",
        title: "Correct procedure",
        description: "You declared the conflict and stepped aside. Another committee member evaluates your relative's proposal impartially.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-05-d",
        title: "Observation",
        description: "You mentioned the conflict verbally but kept voting. The committee questions your impartiality and asks you to withdraw from the process.",
        options: [],
        isEnding: true,
      },
    ],
  },
  {
    id: "sim-06",
    title: "Targeted phishing",
    description: "You receive an email that appears to come from the IT department asking you to verify your password due to a \"suspicious access attempt.\"",
    moduleId: "IA-MOD-07",
    moduleTitle: "Cybersecurity and technology use",
    startNodeId: "sim-06-a",
    nodes: [
      {
        id: "sim-06-a",
        title: "The suspicious email",
        description: "The message has urgency, slight spelling errors, and a link to reset credentials. The sender claims to be from technical support.",
        options: [
          {
            id: "sim-06-a-1",
            text: "Click the link and enter your credentials",
            nextNodeId: "sim-06-b",
            feedback: "Incorrect. Never click on unsolicited verification links or deliver your password by email.",
            scoreImpact: -15,
          },
          {
            id: "sim-06-a-2",
            text: "Do not click and report the email to the security team",
            nextNodeId: "sim-06-c",
            feedback: "Correct. Reporting the phishing attempt allows the security team to block the threat and protect everyone.",
            scoreImpact: 10,
          },
          {
            id: "sim-06-a-3",
            text: "Reply to the email asking if it is legitimate",
            nextNodeId: "sim-06-d",
            feedback: "Partially correct. Replying can confirm your email is active and attract more attacks. It is best not to reply and report directly.",
            scoreImpact: -5,
          },
        ],
        isEnding: false,
      },
      {
        id: "sim-06-b",
        title: "Compromised account",
        description: "You entered your credentials on a fake site. An attacker accesses your email and the customer data you manage.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-06-c",
        title: "Attack blocked",
        description: "You reported the email. The security team blocks the domain and alerts the entire company about the phishing attempt.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-06-d",
        title: "Response to the attacker",
        description: "By replying, you confirm your email is active. You receive more phishing messages targeted specifically at you.",
        options: [],
        isEnding: true,
      },
    ],
  },
  {
    id: "sim-07",
    title: "Supplier without due diligence",
    description: "You urgently need to hire a supplier for a critical service. An acquaintance recommends a company that has not gone through the third-party evaluation process.",
    moduleId: "IA-MOD-09",
    moduleTitle: "Relations with third parties",
    startNodeId: "sim-07-a",
    nodes: [
      {
        id: "sim-07-a",
        title: "The recommendation",
        description: "The supplier promises fast delivery and a good price, but there is no information about their background, reputation, or regulatory compliance.",
        options: [
          {
            id: "sim-07-a-1",
            text: "Hire immediately due to urgency",
            nextNodeId: "sim-07-b",
            feedback: "Incorrect. A third party should not be hired without conducting due diligence.",
            scoreImpact: -15,
          },
          {
            id: "sim-07-a-2",
            text: "Require due diligence before hiring",
            nextNodeId: "sim-07-c",
            feedback: "Correct. Third-party evaluation is mandatory before any commercial relationship, even with urgency.",
            scoreImpact: 10,
          },
          {
            id: "sim-07-a-3",
            text: "Hire for a short period while due diligence is done",
            nextNodeId: "sim-07-d",
            feedback: "Partially correct. Without complete due diligence, no formal commercial relationship should begin.",
            scoreImpact: -5,
          },
        ],
        isEnding: false,
      },
      {
        id: "sim-07-b",
        title: "Supplier non-compliance",
        description: "The supplier does not comply with labor and safety regulations. The company faces fines and reputational damage for not verifying their background.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-07-c",
        title: "Evaluation completed",
        description: "You have conducted due diligence. The supplier meets the requirements and the commercial relationship begins with all guarantees.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-07-d",
        title: "Risk assumed",
        description: "You started the relationship without complete due diligence. The supplier misses deadlines and there is no clear contract to protect the company.",
        options: [],
        isEnding: true,
      },
    ],
  },
  {
    id: "sim-08",
    title: "The hazardous waste spill",
    description: "During a routine operation, you notice that an operator is dumping chemical waste into the rain drain instead of the hazardous waste container.",
    moduleId: "IA-MOD-14",
    moduleTitle: "Environment and responsibility",
    startNodeId: "sim-08-a",
    nodes: [
      {
        id: "sim-08-a",
        title: "The improper dumping",
        description: "The operator says they \"have always done it this way\" and that there is no time to take the waste to the proper location.",
        options: [
          {
            id: "sim-08-a-1",
            text: "Look the other way to avoid trouble",
            nextNodeId: "sim-08-b",
            feedback: "Incorrect. Ignoring an environmental violation makes you complicit and exposes the company to severe penalties.",
            scoreImpact: -15,
          },
          {
            id: "sim-08-a-2",
            text: "Stop the dumping and report to the environmental officer",
            nextNodeId: "sim-08-c",
            feedback: "Correct. You must stop the unsafe activity and report it immediately to contain the impact and correct the procedure.",
            scoreImpact: 10,
          },
          {
            id: "sim-08-a-3",
            text: "Tell the operator to be more careful next time",
            nextNodeId: "sim-08-d",
            feedback: "Partially correct. A verbal warning is not enough; the incident must be reported and documented.",
            scoreImpact: -5,
          },
        ],
        isEnding: false,
      },
      {
        id: "sim-08-b",
        title: "Contamination",
        description: "The waste reaches the drainage system and affects the local ecosystem. The company receives an environmental fine and reputational damage.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-08-c",
        title: "Correction",
        description: "You stopped the dumping and reported the incident. The environmental team contains the spill and trains the operator in the correct procedure.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-08-d",
        title: "Repetition",
        description: "The operator dumps waste incorrectly again the next day because there was no formal consequence or report.",
        options: [],
        isEnding: true,
      },
    ],
  },
  {
    id: "sim-09",
    title: "Harassment in the workplace",
    description: "A colleague repeatedly makes inappropriate comments about another person's appearance on the team, creating an uncomfortable environment.",
    moduleId: "IA-MOD-12",
    moduleTitle: "Respect and workplace",
    startNodeId: "sim-09-a",
    nodes: [
      {
        id: "sim-09-a",
        title: "The comments",
        description: "You have witnessed several comments and jokes that make a female colleague feel uncomfortable. She has not said anything publicly.",
        options: [
          {
            id: "sim-09-a-1",
            text: "Do not intervene to avoid getting into trouble",
            nextNodeId: "sim-09-b",
            feedback: "Incorrect. Silence allows the harassment to continue. You should report it or support the affected person.",
            scoreImpact: -15,
          },
          {
            id: "sim-09-a-2",
            text: "Report to human resources or the ethics channel",
            nextNodeId: "sim-09-c",
            feedback: "Correct. Reporting the behavior allows the company to investigate and protect the affected person.",
            scoreImpact: 10,
          },
          {
            id: "sim-09-a-3",
            text: "Tell the colleague in private to stop",
            nextNodeId: "sim-09-d",
            feedback: "Partially correct. Speaking in private can help, but if the behavior continues, it must be reported formally.",
            scoreImpact: 0,
          },
        ],
        isEnding: false,
      },
      {
        id: "sim-09-b",
        title: "Escalation",
        description: "The behavior continues and the affected person ends up resigning due to the hostile environment. The company loses talent and faces a claim.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-09-c",
        title: "Intervention",
        description: "You reported the incident. Human resources investigates and takes corrective action, restoring a respectful work environment.",
        options: [],
        isEnding: true,
      },
      {
        id: "sim-09-d",
        title: "No change",
        description: "You asked the colleague to stop, but the comments continue. Without a formal report, there is no record or consequence.",
        options: [],
        isEnding: true,
      },
    ],
  },
];
