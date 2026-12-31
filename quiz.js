const quiz = {
  week: "2026-12-28",
  title: "Week of December 28",
  questions: [
    {q: "What has Vodafone told some UK customers about the intrusion it detected on December 22?",
     options: ["Its mobile network was down for a week", "Fewer than 25,000 customers had information accessed, which for some included bank account numbers and sort codes", "All 28 million customers had passwords stolen", "Ransomware encrypted its billing systems"],
     answer: 1,
     explain: "Vodafone says fewer than 25,000 UK customers were affected and the data varies by person. A customer notice listed partial card details and bank account numbers with sort codes, but not banking logins, passwords or PINs."},
    {q: "Why should vCenter admins who installed 8.0 U3m last month still update again?",
     options: ["U3m broke vMotion", "U3m fixed a different zero-day and does not fix the exploited sendmail command injection CVE-2026-149566", "U3m was withdrawn as malware", "They don't need to; U3m covers everything"],
     answer: 1,
     explain: "CISA added CVE-2026-149566 to its exploited list on December 30. It is fixed in 8.0 U3n, 9.0.2.0400 and 9.1.2.0100, and Broadcom lists no workaround."},
    {q: "How did an intruder get into the Apache Software Foundation's internal systems, according to its disclosure?",
     options: ["By phishing a board member", "Through a public Apache Syncope demo that handed out admin logins, combined with a connector that lets admins run commands", "By poisoning an Apache release on Maven Central", "Through a stolen GitHub token for the httpd project"],
     answer: 1,
     explain: "The demo gave visitors administrator credentials, and CVE-2026-149407 in the bundled ConnId CMD connector let an admin run operating system commands. The ASF says it has found no sign that project releases were affected."},
    {q: "Why isn't turning off modelines a complete fix for the Vim flaw CVE-2026-160591?",
     options: ["Modelines can't be turned off", "The same sandbox gap can also be reached through a crafted tags file", "The flaw is in the graphical version only", "It needs root to exploit"],
     answer: 1,
     explain: "The fix in patch 9.2.1608 blocks key codes from being set in a modeline or the sandbox. Without it, a crafted tags file can still trigger the bug, so updating is the real fix."},
    {q: "How did attackers get the Zoho customer records they copied?",
     options: ["By exploiting a ManageEngine zero-day", "By tricking two employees and taking over their work accounts", "Through a misconfigured public cloud bucket", "By bribing a contractor"],
     answer: 1,
     explain: "Zoho says social engineering gave attackers two employee accounts, one of which was used to copy contact, invoice and contract details. It says logins, card numbers and app data were not exposed."}
  ]
};
