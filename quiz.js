const quiz = {
  week: "2026-12-07",
  title: "Week of December 7",
  questions: [
    {q: "How does the exploited Exchange zero-day CVE-2026-145693 reach its victims?",
     options: ["Through a malicious Teams meeting invite", "Through a crafted email opened in Outlook Web Access", "Through a poisoned Exchange update package", "Through a stolen admin password"],
     answer: 1,
     explain: "It is a cross-site scripting flaw in OWA: a crafted email can run JavaScript in the victim's webmail session, and the attacker needs no account."},
    {q: "Why will Apache never patch the critical Submarine flaw CVE-2026-129817?",
     options: ["It is already exploited beyond repair", "The project was retired to the Apache Attic in 2024", "Apache disputes that it is a vulnerability", "The fix would break Kubernetes"],
     answer: 1,
     explain: "Submarine moved to the Apache Attic in July 2024, so it has no maintainers. Apache recommends restricting access and migrating to a maintained platform."},
    {q: "What unusual type of data does the Redwire gang claim it stole from Liberty Mutual's claim-photo vendor?",
     options: ["Voice recordings of claim calls", "Photos of customers' homes, inside and out", "Drivers' dashcam videos", "Scanned passports"],
     answer: 1,
     explain: "Redwire claims 165,000 insurance records and 257,000 home photos from the insurer's home-scan process. Liberty Mutual has not confirmed the figures."},
    {q: "What did LG Energy Solution do after detecting an intrusion on December 6?",
     options: ["Paid a ransom within hours", "Shut down its network and suspended production at plants worldwide", "Moved all production to a backup site", "Kept plants running and disconnected only email"],
     answer: 1,
     explain: "The battery maker took its network offline within about two and a half hours and said plants would restart in phases after safety checks."},
    {q: "Whose reverse-shell connections to customer routers did GL.iNet admit were its own?",
     options: ["Connections researchers had attributed to the attackers", "Connections from a government agency", "Connections from a rival vendor", "Connections from customers' ISPs"],
     answer: 0,
     explain: "GL.iNet said it opened the connections while repairing routers after its GoodCloud breach, and apologized for not disclosing that sooner."}
  ]
};
