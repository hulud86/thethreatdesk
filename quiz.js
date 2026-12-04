const quiz = {
  week: "2026-11-30",
  title: "Week of November 30",
  questions: [
    {q: "What does Woolworths say was NOT exposed in its customer database breach?",
     options: ["Home addresses", "Dates of birth", "Credit card details, bank information and passwords", "Everyday Rewards card numbers"],
     answer: 2,
     explain: "Woolworths says names, birth dates, addresses, contact details and Rewards card numbers were exposed, but not card, bank or password data."},
    {q: "What did attackers need to guess to exploit the TeamCity flaw CVE-2026-136858?",
     options: ["The admin's password", "A valid build agent ID", "The server's TLS certificate", "A GitHub access token"],
     answer: 1,
     explain: "watchTowr saw attackers trying to guess build agent IDs, which the agent-impersonation attack requires. That is easier when agents are numbered sequentially."},
    {q: "How did researchers recover two years of commands from the China-aligned GitDoor backdoor?",
     options: ["By seizing the attackers' servers", "From deleted commits that remained in public GitHub history", "From a leaked chat log", "By decrypting satellite traffic"],
     answer: 1,
     explain: "The operators deleted commands hours later, but the commits stayed in the repositories' public history, letting Apiiro decode over 80,000 of them."},
    {q: "Under the UK's ransomware plan, how quickly must medium and large organizations report an attack?",
     options: ["Within 24 hours", "Within 72 hours", "Within 30 days", "Only if they pay"],
     answer: 1,
     explain: "Covered organizations must report within 72 hours of discovering an attack, with a follow-up report after 28 days."},
    {q: "At one of the two companies breached by the AI agent that failed against Perplexity, where did the agent find a live OAuth token?",
     options: ["In a phishing reply", "In deleted git history", "On a sticky note in a photo", "In a public Slack channel"],
     answer: 1,
     explain: "Perplexity says the Cairn-driven agent found a live customer OAuth token in deleted git history and used it to gain admin control of a workspace."}
  ]
};
