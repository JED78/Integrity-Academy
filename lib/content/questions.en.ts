export type QuizOptionInput = {
  text: string;
  correct: boolean;
  feedback?: string;
};

export type ModuleQuestionInput = {
  moduleId: string;
  prompt: string;
  explanation: string;
  options: QuizOptionInput[];
};

export const MODULE_QUESTIONS_EN: ModuleQuestionInput[] = [
  {
    moduleId: "IA-MOD-01",
    prompt:
      "According to the general rule, what should you avoid if another person could not legitimately do something?",
    explanation:
      "The general rule prohibits asking, allowing, or covering up another person doing something you could not legitimately do yourself.",
    options: [
      {
        text: "Asking, allowing, or covering up that another person does something you could not legitimately do.",
        correct: true,
        feedback: "It is expressly prohibited by the general rule of the module.",
      },
      {
        text: "Asking a colleague to do it if they voluntarily agree.",
        correct: false,
        feedback: "The colleague's consent does not legitimize the action.",
      },
      {
        text: "Doing it only if a supervisor authorizes it verbally.",
        correct: false,
        feedback: "Verbal authorization does not convert the illegitimate into legitimate.",
      },
      {
        text: "Doing it and documenting it later through approved channels.",
        correct: false,
        feedback: "Documenting later does not justify doing something that is not legitimate.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-01",
    prompt:
      "A supervisor asks you to close a task as completed, but a mandatory check is missing. What should you do?",
    explanation:
      "The case study indicates that the deadline does not justify falsifying the task status; you must explain which control is missing.",
    options: [
      {
        text: "Do not mark the task as final, explain which control is missing, and request a realistic date.",
        correct: true,
        feedback: "It is the appropriate response from the module's case study.",
      },
      {
        text: "Mark it as completed and complete the check later.",
        correct: false,
        feedback: "It would mean falsifying the task status.",
      },
      {
        text: "Ask the supervisor to do it for you.",
        correct: false,
        feedback: "It does not exempt you from the responsibility of not falsifying the status.",
      },
      {
        text: "Leave the task pending without informing anyone.",
        correct: false,
        feedback: "It does not communicate the problem nor seek a solution.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-01",
    prompt:
      "If when applying the practical integrity test some answer raises doubts, what should you do with a non-urgent decision?",
    explanation:
      "The module establishes that if any answer raises doubts, you must stop the non-urgent decision and consult the designated responsible person.",
    options: [
      {
        text: "Stop the decision and consult the designated responsible person.",
        correct: true,
        feedback: "Matches the module's instruction when facing doubts in the practical test.",
      },
      {
        text: "Continue and justify the decision later.",
        correct: false,
        feedback: "Ignoring doubts goes against the practical integrity test.",
      },
      {
        text: "Consult only a trusted colleague.",
        correct: false,
        feedback: "Consultation must be with the designated responsible person, not just a colleague.",
      },
      {
        text: "Apply it anyway if it is urgent.",
        correct: false,
        feedback: "The test applies to non-urgent decisions; urgency does not eliminate doubts.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-02",
    prompt: "According to the decision method, what is the first step when evaluating an option?",
    explanation:
      "The first step of the method is to define the fact, separating proven facts from hypotheses and opinions.",
    options: [
      {
        text: "Define the fact: separate proven facts, hypotheses, and opinions.",
        correct: true,
        feedback: "It is step 1 of the module's decision method.",
      },
      {
        text: "Choose and justify the option immediately.",
        correct: false,
        feedback: "It is step 6, not the first one.",
      },
      {
        text: "Consult only the decision approver.",
        correct: false,
        feedback: "It does not substitute defining the fact nor the complete method.",
      },
      {
        text: "Generate alternatives without analyzing the facts.",
        correct: false,
        feedback: "Alternatives are generated after defining the fact and identifying affected parties.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-02",
    prompt:
      "A supplier offers to deliver early if an acceptance test is skipped. What is the appropriate response?",
    explanation:
      "The case study indicates that acceptance can only occur after completing controls and valid authorizations.",
    options: [
      {
        text: "Do not accept the omission; evaluate logistical alternatives and consult Quality/Operations.",
        correct: true,
        feedback: "It is the appropriate response from the module's case study.",
      },
      {
        text: "Accept the omission if the supplier takes responsibility in writing.",
        correct: false,
        feedback: "A mandatory acceptance test cannot be skipped.",
      },
      {
        text: "Accept only if the client authorizes it.",
        correct: false,
        feedback: "Skipping controls is not resolved with client authorization.",
      },
      {
        text: "Skip the test and document that it was performed.",
        correct: false,
        feedback: "It would mean falsifying that a mandatory control was completed.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-02",
    prompt: "What should the decision record include according to the module?",
    explanation:
      "The module indicates documenting date, subject, known facts, options, risks, consultations, approver, and outcome, without unnecessary personal data.",
    options: [
      {
        text: "Date, subject, known facts, options, risks, consultations, approver, and outcome.",
        correct: true,
        feedback: "Matches the decision record section of the module.",
      },
      {
        text: "Only the final outcome and the decision date.",
        correct: false,
        feedback: "Insufficient; the rest of the required elements are missing.",
      },
      {
        text: "The personal data of all people involved.",
        correct: false,
        feedback: "The module warns not to include unnecessary personal data.",
      },
      {
        text: "Only the options that were rejected.",
        correct: false,
        feedback: "All options considered must be documented, not only the rejected ones.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-03",
    prompt: "When should you communicate a possible conflict of interest?",
    explanation:
      "The conduct rule indicates communicating the situation even if you are not sure a conflict exists.",
    options: [
      {
        text: "Before intervening in the decision, even if you are not sure a conflict exists.",
        correct: true,
        feedback: "Matches the conduct rule of the module.",
      },
      {
        text: "Only when the conflict is real and proven.",
        correct: false,
        feedback: "Potential and apparent conflicts must also be communicated.",
      },
      {
        text: "After participating in the evaluation.",
        correct: false,
        feedback: "Communication must be prior to intervening in the decision.",
      },
      {
        text: "Never, if you can be impartial.",
        correct: false,
        feedback: "«I can be impartial» is a warning sign, not a reason not to declare.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-03",
    prompt:
      "Your partner works for a company participating in a tender you coordinate. What should you do?",
    explanation:
      "The case study indicates declaring the relationship immediately and stepping aside until receiving formal instructions.",
    options: [
      {
        text: "Declare the relationship immediately and step aside from the preparation, evaluation, and award until receiving formal instructions.",
        correct: true,
        feedback: "It is the appropriate response from the module's case study.",
      },
      {
        text: "Declare it but continue coordinating the tender.",
        correct: false,
        feedback: "You must step away from the affected decision while the measure is determined.",
      },
      {
        text: "Hide it to avoid delaying the process.",
        correct: false,
        feedback: "Hiding a relevant relationship is prohibited conduct.",
      },
      {
        text: "Ask your partner to withdraw from the company.",
        correct: false,
        feedback: "It is not the response indicated in the module; the key is to declare and step aside.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-03",
    prompt:
      "While the appropriate measure for a conflict is being determined, what should you avoid doing?",
    explanation:
      "Conduct rules prohibit participating in the evaluation, negotiation, approval, or payment while the measure is being determined.",
    options: [
      {
        text: "Participating in the evaluation, negotiation, approval, or payment of the affected decision.",
        correct: true,
        feedback: "It is prohibited while the appropriate measure is being determined.",
      },
      {
        text: "Communicating the situation through the designated internal channel.",
        correct: false,
        feedback: "It is expected conduct, not something to avoid.",
      },
      {
        text: "Waiting for an independent evaluation.",
        correct: false,
        feedback: "It is part of the module's procedure.",
      },
      {
        text: "Updating the declaration if circumstances change.",
        correct: false,
        feedback: "It is a step in the procedure, not prohibited conduct.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-04",
    prompt: "To which sectors does the module's bribery prohibition apply?",
    explanation:
      "The general rule establishes that the prohibition applies to both the public and private sectors.",
    options: [
      {
        text: "Both the public and private sectors.",
        correct: true,
        feedback: "Matches the module's general rule.",
      },
      {
        text: "Only the public sector.",
        correct: false,
        feedback: "The prohibition is not limited to the public sector.",
      },
      {
        text: "Only the private sector.",
        correct: false,
        feedback: "The prohibition is not limited to the private sector.",
      },
      {
        text: "Only international contracts.",
        correct: false,
        feedback: "It applies to all commercial or administrative decisions, not only international ones.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-04",
    prompt:
      "A consultant requests an extraordinary commission and claims to have contacts that will guarantee the award. What should you do?",
    explanation:
      "The case study indicates not accepting the proposal and referring the case to third-party review and Compliance.",
    options: [
      {
        text: "Do not accept the proposal; request scope, deliverables, and commercial justification, and refer the case to Compliance.",
        correct: true,
        feedback: "It is the appropriate response from the module's case study.",
      },
      {
        text: "Accept the commission if the contacts are real.",
        correct: false,
        feedback: "Having contacts does not justify an extraordinary commission to influence the award.",
      },
      {
        text: "Negotiate a lower commission.",
        correct: false,
        feedback: "It would still be an undue advantage to influence the decision.",
      },
      {
        text: "Accept it only if paid through a third party.",
        correct: false,
        feedback: "Paying through a third party does not eliminate the bribery prohibition.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-04",
    prompt: "What is a mandatory control for third-party payments according to the module?",
    explanation:
      "Mandatory controls include rejecting payments to third-party accounts not linked without justification and approval, and not splitting payments or making facilitation payments.",
    options: [
      {
        text: "Rejecting payments to third-party accounts not linked without justification and approval.",
        correct: true,
        feedback: "It is one of the module's mandatory controls.",
      },
      {
        text: "Splitting payments to evade control limits.",
        correct: false,
        feedback: "It is expressly prohibited.",
      },
      {
        text: "Making facilitation payments if there is a hurry.",
        correct: false,
        feedback: "Making facilitation payments is prohibited.",
      },
      {
        text: "Paying to the contractor's personal accounts.",
        correct: false,
        feedback: "It is not among the mandatory controls and may be irregular.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-05",
    prompt: "What condition must a courtesy meet to be legitimate according to the module?",
    explanation:
      "The general rule establishes that only legitimate, moderate, occasional, transparent, and permitted courtesies may be offered or accepted.",
    options: [
      {
        text: "Being moderate, occasional, transparent, and permitted by law and the rules of all parties.",
        correct: true,
        feedback: "Matches the module's general rule.",
      },
      {
        text: "Being delivered in secret to avoid misunderstandings.",
        correct: false,
        feedback: "Secret gifts are prohibited.",
      },
      {
        text: "Being luxury if it is for an important client.",
        correct: false,
        feedback: "Excessive or luxury invitations are prohibited.",
      },
      {
        text: "Being accompanied by a preferential decision in exchange.",
        correct: false,
        feedback: "They must never be exchanged for a decision or preferential treatment.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-05",
    prompt:
      "A supplier invites you on a leisure trip just before awarding you a contract. What is the appropriate response?",
    explanation:
      "The case study indicates rejecting the invitation, informing the purchasing manager, and declaring the offer.",
    options: [
      {
        text: "Reject the invitation, inform the purchasing manager, and declare the offer.",
        correct: true,
        feedback: "It is the appropriate response from the module's case study.",
      },
      {
        text: "Accept if it does not affect the award decision.",
        correct: false,
        feedback: "A leisure invitation from a bidder is a red flag.",
      },
      {
        text: "Accept and declare it after the award.",
        correct: false,
        feedback: "It must be rejected before the decision, not declared afterwards.",
      },
      {
        text: "Accept only if it is low value.",
        correct: false,
        feedback: "It is a leisure trip from a bidder, not an occasional and moderate courtesy.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-05",
    prompt: "Which of the following is prohibited as a courtesy according to the module?",
    explanation:
      "Prohibitions include cash or equivalents except for exceptions expressly approved by policy.",
    options: [
      {
        text: "Cash or equivalents, except for exceptions expressly approved by policy.",
        correct: true,
        feedback: "It is expressly prohibited except for approved exceptions.",
      },
      {
        text: "Occasional invitations with a professional agenda.",
        correct: false,
        feedback: "They may be legitimate if they meet the module's conditions.",
      },
      {
        text: "Moderate gifts delivered openly.",
        correct: false,
        feedback: "They may be legitimate if they meet the module's conditions.",
      },
      {
        text: "Pre-approved business meals.",
        correct: false,
        feedback: "They may be legitimate if they have prior approval.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-06",
    prompt: "What is the general rule for accessing information according to the module?",
    explanation:
      "The general rule limits access to information necessary for a legitimate function and its use to the authorized purpose.",
    options: [
      {
        text: "Access only the information you need for a legitimate function and use it for the authorized purpose.",
        correct: true,
        feedback: "Matches the module's general rule.",
      },
      {
        text: "Access all internal information out of professional curiosity.",
        correct: false,
        feedback: "You must access only what is necessary for a legitimate function.",
      },
      {
        text: "Share confidential information with any colleague.",
        correct: false,
        feedback: "It must only be shared with authorized recipients and through approved channels.",
      },
      {
        text: "Use client information for different purposes if it benefits the business.",
        correct: false,
        feedback: "Using information for purposes other than authorized ones is prohibited.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-06",
    prompt:
      "A colleague requests a sheet with complete personal data for a general presentation. What should you do?",
    explanation:
      "The case study indicates asking which fields are essential and offering aggregated or anonymized data if sufficient for the purpose.",
    options: [
      {
        text: "Ask which fields are essential and offer aggregated or anonymized data if sufficient.",
        correct: true,
        feedback: "It is the appropriate response from the module's case study.",
      },
      {
        text: "Deliver the full sheet to avoid delaying the presentation.",
        correct: false,
        feedback: "It does not minimize data nor respect the purpose principle.",
      },
      {
        text: "Refuse without offering alternatives.",
        correct: false,
        feedback: "The module suggests offering aggregated or anonymized data if sufficient.",
      },
      {
        text: "Deliver only names without surnames.",
        correct: false,
        feedback: "It is not known if it is sufficient; you must ask which fields are essential.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-06",
    prompt: "In the event of loss, unauthorized access, or erroneous sending of information, what should you do?",
    explanation:
      "The incidents section indicates notifying immediately through the security/privacy channel, without hiding it or deleting evidence.",
    options: [
      {
        text: "Notify it immediately through the security/privacy channel, without hiding it or deleting evidence.",
        correct: true,
        feedback: "Matches the incidents section of the module.",
      },
      {
        text: "Try to resolve it privately before notifying.",
        correct: false,
        feedback: "It must be notified immediately through the established channel.",
      },
      {
        text: "Delete records to eliminate evidence.",
        correct: false,
        feedback: "Deleting evidence is expressly prohibited.",
      },
      {
        text: "Wait for someone to discover it.",
        correct: false,
        feedback: "You must notify it yourself without delay.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-07",
    prompt:
      "What should you do if you receive an urgent message asking for credentials or a bank account change?",
    explanation:
      "The phishing and social engineering section indicates distrusting such messages and confirming through a known independent channel.",
    options: [
      {
        text: "Distrust and confirm the request through a known independent channel.",
        correct: true,
        feedback: "Matches the phishing and social engineering section of the module.",
      },
      {
        text: "Provide the credentials due to the urgency of the message.",
        correct: false,
        feedback: "Credentials or verification codes must never be shared.",
      },
      {
        text: "Change the bank account immediately.",
        correct: false,
        feedback: "First you must verify the request through an independent channel.",
      },
      {
        text: "Reply to the same message asking for more details.",
        correct: false,
        feedback: "You should not interact with the suspicious message; use another channel.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-07",
    prompt:
      "You receive an email from the supposed finance director asking to pay an invoice urgently to a new account. What should you do?",
    explanation:
      "The case study indicates not paying nor replying, verifying through a second channel, and activating the antifraud procedure.",
    options: [
      {
        text: "Do not pay nor reply; verify the change with a known contact through a second channel and activate the antifraud procedure.",
        correct: true,
        feedback: "It is the appropriate response from the module's case study.",
      },
      {
        text: "Pay immediately to avoid delays.",
        correct: false,
        feedback: "It is a possible impersonation; do not pay without verifying.",
      },
      {
        text: "Reply to the email confirming the new account.",
        correct: false,
        feedback: "You should not reply to the suspicious email.",
      },
      {
        text: "Pay half and consult later.",
        correct: false,
        feedback: "No payment should be made without verifying the account change.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-07",
    prompt: "What is a mandatory cybersecurity practice according to the module?",
    explanation:
      "Mandatory practices include unique and robust passwords with an approved manager; sharing credentials and connecting unknown devices are prohibited.",
    options: [
      {
        text: "Use unique and robust passwords and an approved manager.",
        correct: true,
        feedback: "It is one of the module's mandatory practices.",
      },
      {
        text: "Share credentials with the team to speed up work.",
        correct: false,
        feedback: "Sharing credentials is prohibited.",
      },
      {
        text: "Connect unauthorized USB drives if they are useful.",
        correct: false,
        feedback: "Connecting unauthorized USB devices is prohibited.",
      },
      {
        text: "Use public networks without restrictions.",
        correct: false,
        feedback: "Public networks should be avoided or approved corporate mechanisms used.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-08",
    prompt: "What conduct is prohibited with competitors according to the module?",
    explanation:
      "Prohibited conduct includes fixing prices or price components with competitors.",
    options: [
      {
        text: "Fixing prices or price components with competitors.",
        correct: true,
        feedback: "It is expressly prohibited as collusive conduct.",
      },
      {
        text: "Competing by merit, quality, price, service, and innovation.",
        correct: false,
        feedback: "It is the recommended way to compete, not a prohibition.",
      },
      {
        text: "Using public sources to obtain market information.",
        correct: false,
        feedback: "Using public sources or lawful methods is permitted.",
      },
      {
        text: "Limiting conversations at trade shows to legitimate topics.",
        correct: false,
        feedback: "It is expected conduct in contacts with competitors.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-08",
    prompt:
      "In a sector meeting, someone proposes that companies stop competing for certain clients. What should you do?",
    explanation:
      "The case study indicates rejecting the proposal, not participating, leaving if it continues, and communicating the incident to Legal/Compliance.",
    options: [
      {
        text: "Reject the proposal, do not participate in the debate, leave the meeting if it continues, and communicate it to Legal/Compliance.",
        correct: true,
        feedback: "It is the appropriate response from the module's case study.",
      },
      {
        text: "Accept the proposal to avoid conflicts.",
        correct: false,
        feedback: "It would mean allocating clients, a prohibited conduct.",
      },
      {
        text: "Participate in the debate without committing.",
        correct: false,
        feedback: "You must clearly object and not participate in the sensitive debate.",
      },
      {
        text: "Inform only if other companies accept.",
        correct: false,
        feedback: "You must communicate the incident regardless of what others do.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-08",
    prompt: "What type of competitor information can be used according to the module?",
    explanation:
      "The module indicates using public sources or lawful methods and not accepting information obtained improperly.",
    options: [
      {
        text: "Information from public sources or lawful methods.",
        correct: true,
        feedback: "Matches the competitor information section of the module.",
      },
      {
        text: "Confidential documents requested from a competitor.",
        correct: false,
        feedback: "Requesting confidential documents is prohibited.",
      },
      {
        text: "Information that reasonably appears to have been obtained improperly.",
        correct: false,
        feedback: "Information that appears to have been obtained improperly must not be accepted.",
      },
      {
        text: "Third-party trade secrets without authorization.",
        correct: false,
        feedback: "Obtaining or using trade secrets without authorization is prohibited.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-09",
    prompt: "What should be evaluated in third-party due diligence according to the module?",
    explanation:
      "The due diligence section details what to evaluate according to risk, such as identity, beneficial ownership, reputation, and sanctions.",
    options: [
      {
        text: "Identity, beneficial ownership, control structure, reputation, sanctions, labor practices, and information security, among others.",
        correct: true,
        feedback: "Matches the due diligence aspects proportional to risk.",
      },
      {
        text: "Only the fee offered by the third party.",
        correct: false,
        feedback: "Insufficient; due diligence covers multiple risk aspects.",
      },
      {
        text: "Only the third party's experience.",
        correct: false,
        feedback: "It is only one of several aspects to evaluate.",
      },
      {
        text: "Nothing if the third party is recommended by an employee.",
        correct: false,
        feedback: "Due diligence is mandatory before starting the relationship, regardless of recommendations.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-09",
    prompt:
      "An agent proposes using a local subagent that does not want to provide their data. What should you do?",
    explanation:
      "The case study indicates not authorizing their participation or associated payments and not continuing if they do not cooperate.",
    options: [
      {
        text: "Do not authorize their participation or associated payments; request information and formal evaluation, and do not continue if they do not cooperate.",
        correct: true,
        feedback: "It is the appropriate response from the module's case study.",
      },
      {
        text: "Authorize it with payments conditioned on cooperation.",
        correct: false,
        feedback: "You must not authorize or pay if they do not provide the data.",
      },
      {
        text: "Accept that they do not provide data if the agent responds for them.",
        correct: false,
        feedback: "The subagent's lack of cooperation implies not continuing with the relationship.",
      },
      {
        text: "Request the data yourself directly from the subagent.",
        correct: false,
        feedback: "The module does not indicate this action; the key is not to authorize or pay without formal evaluation.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-09",
    prompt: "What should be verified before paying a third party according to contract management?",
    explanation:
      "Contract management includes verifying that services were rendered before paying.",
    options: [
      {
        text: "That services were rendered before paying.",
        correct: true,
        feedback: "It is a contract management rule of the module.",
      },
      {
        text: "That the third party requests it in writing.",
        correct: false,
        feedback: "A written request does not substitute verifying the service rendered.",
      },
      {
        text: "That the payment is made to a third-party account.",
        correct: false,
        feedback: "Payments to third-party accounts are a red flag.",
      },
      {
        text: "That the contract is up for renewal.",
        correct: false,
        feedback: "Renewal is not a requirement to verify payment for services rendered.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-10",
    prompt: "How should operations be recorded according to the module?",
    explanation:
      "The general rule indicates recording operations completely, accurately, timely, and with sufficient support.",
    options: [
      {
        text: "Completely, accurately, timely, and with sufficient support.",
        correct: true,
        feedback: "Matches the module's general rule.",
      },
      {
        text: "Summarized if the volume is large.",
        correct: false,
        feedback: "Volume does not justify incomplete or inaccurate records.",
      },
      {
        text: "Only when there is an audit.",
        correct: false,
        feedback: "Records must be timely, not only before an audit.",
      },
      {
        text: "With metrics adjusted to the period's objectives.",
        correct: false,
        feedback: "Altering metrics to adjust them to objectives is prohibited.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-10",
    prompt:
      "You are asked to record as revenue a sale that does not yet meet revenue recognition criteria. What should you do?",
    explanation:
      "The case study indicates not making the entry and consulting Finance/Internal Control according to applicable accounting standards.",
    options: [
      {
        text: "Do not make the requested entry; consult Finance/Internal Control and document the conclusion.",
        correct: true,
        feedback: "It is the appropriate response from the module's case study.",
      },
      {
        text: "Record the revenue and correct it later.",
        correct: false,
        feedback: "It would mean recording information that does not reflect reality.",
      },
      {
        text: "Record it as partial revenue.",
        correct: false,
        feedback: "It would not faithfully reflect the actual operation either.",
      },
      {
        text: "Ask the requester to record it themselves.",
        correct: false,
        feedback: "You must refuse to make the entry and consult the competent area.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-10",
    prompt: "What is prohibited when recording operations according to the module?",
    explanation:
      "Recording rules prohibit splitting operations to evade approval limits, among other conducts.",
    options: [
      {
        text: "Splitting operations to evade approval limits.",
        correct: true,
        feedback: "It is expressly prohibited in recording rules.",
      },
      {
        text: "Recording the operation in the correct period and account.",
        correct: false,
        feedback: "It is expected conduct, not a prohibition.",
      },
      {
        text: "Keeping invoices, contracts, and approvals.",
        correct: false,
        feedback: "It is expected conduct from the module.",
      },
      {
        text: "Respecting dual approval and segregation of duties controls.",
        correct: false,
        feedback: "It is a recording rule of the module.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-11",
    prompt: "What is an example of misconduct according to the module?",
    explanation:
      "Examples of misconduct include falsifying expenses, hours, deliveries, or justifications.",
    options: [
      {
        text: "Falsifying expenses, hours, deliveries, or justifications.",
        correct: true,
        feedback: "It is listed as an example of misconduct in the module.",
      },
      {
        text: "Communicating suspicions through the authorized channel.",
        correct: false,
        feedback: "It is expected conduct, not misconduct.",
      },
      {
        text: "Verifying bank changes independently.",
        correct: false,
        feedback: "It is a preventive control of the module.",
      },
      {
        text: "Segregating functions for payments.",
        correct: false,
        feedback: "It is a preventive control of the module.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-11",
    prompt:
      "You detect repeated reimbursements with similar justifications and inconsistent data. What should you do?",
    explanation:
      "The case study indicates referring the information to the control/audit channel, without publicly accusing or attempting to access third-party accounts.",
    options: [
      {
        text: "Refer the information to the control/audit channel, without publicly accusing nor accessing third-party accounts.",
        correct: true,
        feedback: "It is the appropriate response from the module's case study.",
      },
      {
        text: "Go directly to the suspected person.",
        correct: false,
        feedback: "You should not confront if it could compromise security or review.",
      },
      {
        text: "Access third-party accounts to verify.",
        correct: false,
        feedback: "Attempting to access third-party accounts is prohibited.",
      },
      {
        text: "Modify records to correct inconsistencies.",
        correct: false,
        feedback: "Modifying or deleting records is prohibited.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-11",
    prompt: "What should you do when communicating a fraud suspicion according to the module?",
    explanation:
      "The 'How to act' section indicates noting objective facts and communicating the concern through an authorized channel, without confronting nor modifying records.",
    options: [
      {
        text: "Note objective facts (what, when, and where) and communicate the concern through an authorized channel.",
        correct: true,
        feedback: "Matches the 'How to act' steps of the module.",
      },
      {
        text: "Conduct your own investigation before communicating.",
        correct: false,
        feedback: "You do not need to conduct an investigation on your own.",
      },
      {
        text: "Confront the suspected person immediately.",
        correct: false,
        feedback: "You should not confront if it could compromise security or review.",
      },
      {
        text: "Delete records that could compromise the review.",
        correct: false,
        feedback: "Modifying or deleting records is prohibited.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-12",
    prompt: "What conduct is unacceptable according to the module?",
    explanation:
      "Unacceptable conduct includes sexual harassment or of any other nature.",
    options: [
      {
        text: "Sexual harassment or of any other nature.",
        correct: true,
        feedback: "It is listed as unacceptable conduct in the module.",
      },
      {
        text: "Listening and treating differences with respect.",
        correct: false,
        feedback: "It is expected conduct, not unacceptable.",
      },
      {
        text: "Giving opportunities equitably.",
        correct: false,
        feedback: "It is expected conduct, not unacceptable.",
      },
      {
        text: "Protecting who raises a concern in good faith.",
        correct: false,
        feedback: "It is expected conduct, not unacceptable.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-12",
    prompt:
      "In a meeting, someone makes a humiliating comment about a colleague's origin. What is the appropriate response?",
    explanation:
      "The case study indicates interrupting respectfully if safe, making clear it is not appropriate, and communicating the situation if appropriate.",
    options: [
      {
        text: "Interrupt respectfully if safe, make clear it is not appropriate, and communicate the situation if appropriate.",
        correct: true,
        feedback: "It is the appropriate response from the module's case study.",
      },
      {
        text: "Ignore the comment to avoid creating tension.",
        correct: false,
        feedback: "It allows the inappropriate conduct to continue without correction.",
      },
      {
        text: "Join the comment to not look bad.",
        correct: false,
        feedback: "It would be participating in unacceptable conduct.",
      },
      {
        text: "Wait for the colleague to report it.",
        correct: false,
        feedback: "You can intervene safely or communicate the situation if appropriate.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-12",
    prompt: "What should you do if you witness inappropriate conduct at work?",
    explanation:
      "Expected conduct includes intervening safely or communicating inappropriate conduct.",
    options: [
      {
        text: "Intervene safely or communicate the inappropriate conduct.",
        correct: true,
        feedback: "Matches the module's expected conduct.",
      },
      {
        text: "Remain silent to avoid getting involved.",
        correct: false,
        feedback: "It does not fulfill the duty to intervene or communicate.",
      },
      {
        text: "Spread the incident among colleagues.",
        correct: false,
        feedback: "It is not an appropriate way to act; use established channels.",
      },
      {
        text: "Take retaliation against who communicates it.",
        correct: false,
        feedback: "Retaliation is unacceptable conduct according to the module.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-13",
    prompt: "What does the module say about deadlines or productivity objectives and people's safety?",
    explanation:
      "The general rule establishes that no deadline, cost, or productivity objective justifies exposing a person to an uncontrolled risk.",
    options: [
      {
        text: "No deadline, cost, or productivity objective justifies exposing a person to an uncontrolled risk.",
        correct: true,
        feedback: "Matches the module's general rule.",
      },
      {
        text: "Urgent deadlines justify minor risks.",
        correct: false,
        feedback: "No deadline justifies exposing a person to an uncontrolled risk.",
      },
      {
        text: "The productivity objective has priority over safety.",
        correct: false,
        feedback: "People's safety has priority over productivity objectives.",
      },
      {
        text: "A person can be exposed to risk if the worker accepts it.",
        correct: false,
        feedback: "The worker's acceptance does not justify an uncontrolled risk.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-13",
    prompt:
      "A machine has a defective guard, but there is an urgent order. What should you do?",
    explanation:
      "The case study indicates not operating the machine, signaling and reporting the anomaly, and requesting repair and authorization before resuming.",
    options: [
      {
        text: "Do not operate the machine; signal, report the anomaly, request repair and authorization before resuming.",
        correct: true,
        feedback: "It is the appropriate response from the module's case study.",
      },
      {
        text: "Operate it carefully to fulfill the order.",
        correct: false,
        feedback: "A machine with a defective guard must not be operated.",
      },
      {
        text: "Remove the guard to work faster.",
        correct: false,
        feedback: "It would increase risk and removing guards is prohibited.",
      },
      {
        text: "Operate it only if the supervisor orders it verbally.",
        correct: false,
        feedback: "A verbal order does not justify operating under unsafe conditions.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-13",
    prompt: "What should you do if you do not understand the risk of a task or controls are missing?",
    explanation:
      "Individual responsibilities indicate stopping a task if you do not understand the risk or controls are missing.",
    options: [
      {
        text: "Stop the task.",
        correct: true,
        feedback: "Matches the module's individual responsibilities.",
      },
      {
        text: "Continue with caution.",
        correct: false,
        feedback: "You must stop the task if you do not understand the risk or controls are missing.",
      },
      {
        text: "Ask a colleague to do it.",
        correct: false,
        feedback: "It does not transfer the obligation to stop the task before an ununderstood risk.",
      },
      {
        text: "Report only if an incident occurs.",
        correct: false,
        feedback: "You must stop the task before an incident occurs.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-14",
    prompt: "What is an expected conduct regarding the environment according to the module?",
    explanation:
      "Expected conduct includes correctly managing waste and hazardous substances.",
    options: [
      {
        text: "Separating, storing, transporting, and disposing of waste correctly.",
        correct: true,
        feedback: "It is one of the module's expected conducts.",
      },
      {
        text: "Mixing hazardous waste to save space.",
        correct: false,
        feedback: "Hazardous waste must be managed separately and correctly.",
      },
      {
        text: "Hiding minor spills.",
        correct: false,
        feedback: "Hiding environmental incidents is a red flag and is prohibited.",
      },
      {
        text: "Using any substance without labeling.",
        correct: false,
        feedback: "Hazardous substances require sheets, labeling, and appropriate controls.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-14",
    prompt:
      "You observe a small spill near a drain and do not know what substance it is. What should you do?",
    explanation:
      "The case study indicates avoiding contact, preventing access if safe, informing trained personnel, and following the emergency plan without improvising.",
    options: [
      {
        text: "Avoid contact, prevent access if safe, inform trained personnel, and follow the emergency plan.",
        correct: true,
        feedback: "It is the appropriate response from the module's case study.",
      },
      {
        text: "Clean the spill yourself immediately.",
        correct: false,
        feedback: "You should not improvise a cleanup without knowing the substance.",
      },
      {
        text: "Ignore it because it is small.",
        correct: false,
        feedback: "Any spill near a drain must be communicated and managed.",
      },
      {
        text: "Pour water to dilute the substance.",
        correct: false,
        feedback: "It could worsen the impact; you should not improvise.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-14",
    prompt: "What is prohibited when acting on an environmental incident according to the module?",
    explanation:
      "The 'How to act' section prohibits eliminating waste or altering measurements to hide the fact.",
    options: [
      {
        text: "Eliminating waste nor altering measurements to hide the fact.",
        correct: true,
        feedback: "It is expressly prohibited in the 'How to act' section.",
      },
      {
        text: "Recording the incident with objective data.",
        correct: false,
        feedback: "It is expected conduct, not a prohibition.",
      },
      {
        text: "Informing the environmental manager and emergencies.",
        correct: false,
        feedback: "It is expected conduct from the module.",
      },
      {
        text: "Stopping the activity if there is immediate risk.",
        correct: false,
        feedback: "It is expected conduct from the module.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-15",
    prompt: "What conducts are not tolerated according to the module?",
    explanation:
      "The general rule establishes not tolerating forced labor, illegal child labor, trafficking, violence, discrimination, or abusive labor conditions.",
    options: [
      {
        text: "Forced labor, illegal child labor, trafficking, violence, discrimination, or abusive labor conditions.",
        correct: true,
        feedback: "Matches the module's general rule.",
      },
      {
        text: "Illegal child labor only in countries where it is permitted.",
        correct: false,
        feedback: "Illegal child labor is not tolerated regardless of the country.",
      },
      {
        text: "Abusive labor conditions if they are temporary.",
        correct: false,
        feedback: "Abusive labor conditions are not tolerated.",
      },
      {
        text: "Discrimination for performance reasons.",
        correct: false,
        feedback: "The module prohibits discrimination; performance is a valid objective criterion for labor decisions.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-15",
    prompt:
      "During a visit to a supplier, you observe indications that workers cannot keep their personal documents. What should you do?",
    explanation:
      "The case study indicates communicating the red flag and requesting a risk evaluation, without ignoring the indication because it is an external supplier.",
    options: [
      {
        text: "Communicate the red flag through the specialized channel and request a risk evaluation; do not ignore the indication because it is an external supplier.",
        correct: true,
        feedback: "It is the appropriate response from the module's case study.",
      },
      {
        text: "Directly ask the workers for the documents.",
        correct: false,
        feedback: "Direct investigations or confrontations should not be performed.",
      },
      {
        text: "Ignore the indication because the supplier is external.",
        correct: false,
        feedback: "The indication must not be ignored because it is an external supplier.",
      },
      {
        text: "Confront the supplier's person in charge.",
        correct: false,
        feedback: "You should not confront presumed responsible persons.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-15",
    prompt: "What should you avoid when detecting indications of human rights violations?",
    explanation:
      "The 'How to act' section indicates not conducting direct investigations nor confronting presumed responsible persons.",
    options: [
      {
        text: "Conducting direct investigations nor confronting presumed responsible persons.",
        correct: true,
        feedback: "It is expressly indicated that it should be avoided.",
      },
      {
        text: "Prioritizing the safety of possible victims.",
        correct: false,
        feedback: "It is expected conduct from the module.",
      },
      {
        text: "Communicating the indications to Compliance or HR.",
        correct: false,
        feedback: "It is expected conduct from the module.",
      },
      {
        text: "Recording observable facts without unnecessary sensitive data.",
        correct: false,
        feedback: "It is expected conduct from the module.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-16",
    prompt: "What is prohibited in relations with the public sector according to the module?",
    explanation:
      "Conduct rules prohibit offering benefits to officials to influence their functions.",
    options: [
      {
        text: "Offering benefits to officials or persons close to them to influence their functions.",
        correct: true,
        feedback: "It is expressly prohibited in the conduct rules.",
      },
      {
        text: "Identifying if the client is a public entity.",
        correct: false,
        feedback: "It is an expected conduct rule, not a prohibition.",
      },
      {
        text: "Presenting complete, accurate, and authorized offers.",
        correct: false,
        feedback: "It is an expected conduct rule, not a prohibition.",
      },
      {
        text: "Reviewing tender requirements and eligibility.",
        correct: false,
        feedback: "It is an expected conduct rule, not a prohibition.",
      },
    ],
  },
  {
    moduleId: "IA-MOD-16",
    prompt: "A former official offers internal information about a tender. What should you do?",
    explanation:
      "The case study indicates not accepting nor using the information, consulting Legal/Compliance, and documenting the contact.",
    options: [
      {
        text: "Do not accept nor use that information; consult Legal/Compliance and document the contact.",
        correct: true,
        feedback: "It is the appropriate response from the module's case study.",
      },
      {
        text: "Accept the proposal to avoid conflicts.",
        correct: false,
        feedback: "It would mean allocating clients, a prohibited conduct.",
      },
      {
        text: "Participate in the debate without committing.",
        correct: false,
        feedback: "You must clearly object and not participate in the sensitive debate.",
      },
      {
        text: "Inform only if other companies accept.",
        correct: false,
        feedback: "You must communicate the incident regardless of what others do.",
      },
    ],
  },
];