const quiz = {
  week: "2026-12-28",
  title: "Week of December 28",
  questions: [
    {q: "Why does Foxit say its emergency hotfix is not enough for customers who linked its Admin Console to Microsoft Entra ID?",
     options: ["The hotfix only works on Windows", "It does not revoke client secrets the attackers already took, so customers must delete them themselves", "It disables single sign-on for everyone", "The hotfix has not been released yet"],
     answer: 1,
     explain: "Attackers used a cross-tenant flaw to read customer integration credentials, then signed in to Foxit apps in 100 tenants in 16 minutes. Foxit tells customers to delete the app's client secret and pause directory sync."},
    {q: "Why should vCenter admins who installed 8.0 U3m last month still update again?",
     options: ["U3m broke vMotion", "U3m fixed a different zero-day and does not fix the exploited sendmail command injection CVE-2026-149566", "U3m was withdrawn as malware", "They don't need to; U3m covers everything"],
     answer: 1,
     explain: "CISA added CVE-2026-149566 to its exploited list on December 30. It is fixed in 8.0 U3n, 9.0.2.0400 and 9.1.2.0100, and Broadcom lists no workaround."},
    {q: "How did an intruder get into the Apache Software Foundation's internal systems, according to its disclosure?",
     options: ["By phishing a board member", "Through a public Apache Syncope demo that handed out admin logins, combined with a connector that lets admins run commands", "By poisoning an Apache release on Maven Central", "Through a stolen GitHub token for the httpd project"],
     answer: 1,
     explain: "The demo gave visitors administrator credentials, and CVE-2026-149407 in the bundled ConnId CMD connector let an admin run operating system commands. The ASF says it has found no sign that project releases were affected."},
    {q: "What did Zapier say an intruder reached through an employee's Looker account between March and July 2026?",
     options: ["Only marketing email lists", "Payment card numbers", "Customer names, emails, hashed passwords and Zap configurations, including credentials typed directly into Zap steps", "Nothing; the login attempt failed"],
     answer: 2,
     explain: "Zapier says secrets pasted into webhook or code steps should be treated as exposed, while credentials stored in standard App Connections show no sign of being affected."},
    {q: "How did attackers get the Zoho customer records they copied?",
     options: ["By exploiting a ManageEngine zero-day", "By tricking two employees and taking over their work accounts", "Through a misconfigured public cloud bucket", "By bribing a contractor"],
     answer: 1,
     explain: "Zoho says social engineering gave attackers two employee accounts, one of which was used to copy contact, invoice and contract details. It says logins, card numbers and app data were not exposed."}
  ]
};
