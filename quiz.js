const quiz = {
  week: "2026-12-14",
  title: "Week of December 14",
  questions: [
    {q: "According to Sophos, what had seven of one victim's twelve IIS servers done that still left them open to NemesIIS?",
     options: ["Disabled Windows Defender", "Installed the update but not restarted", "Run an unsupported Linux build", "Opened RDP to the internet"],
     answer: 1,
     explain: "The December .NET fix only takes effect after a reboot. Seven servers had the update installed but had not restarted before Weaxor ransomware hit."},
    {q: "Infrawatch says how many US government servers were backdoored through NemesIIS in under 13 hours?",
     options: ["12", "81", "650", "2,200"],
     answer: 1,
     explain: "Web shells landed on 81 servers at about 65 federal, state, court and municipal bodies, likely orchestrated by the Artex AI framework."},
    {q: "Who was arrested in Romania as part of the international operation against Akira ransomware?",
     options: ["Akira's lead negotiator", "A suspected bulletproof hosting provider for the group", "The author of Akira's encryptor", "A money launderer for Conti"],
     answer: 1,
     explain: "Romanian authorities say the 25-year-old Ukrainian built hosting infrastructure for Akira in 25 countries and was paid about $15,000 a month."},
    {q: "Why is Cloudflare switching off its 1.1.1.1 resolver in Belgium on January 2?",
     options: ["A data protection fine", "A court order to block allegedly pirated sports streams via DNS", "A cyberattack on its Brussels data center", "Sanctions on Belgian ISPs"],
     answer: 1,
     explain: "A Brussels court ordered Cloudflare, Google and Cisco to block sites through their resolvers at €100,000 per day. Cloudflare chose to withdraw instead."},
    {q: "How did attackers get into LOT Polish Airlines data?",
     options: ["Through the APEXX payment breach", "Using credentials taken from an outside claims-handling provider", "Via a flaw in its mobile app", "Through a malicious insider"],
     answer: 1,
     explain: "LOT's parent PGL says intruders used login credentials from its claims provider and downloaded some data before access was blocked. It says the case is unrelated to APEXX."}
  ]
};
