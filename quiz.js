const quiz = {
  week: "2026-12-28",
  title: "Week of December 28",
  questions: [
    {q: "What has Vodafone told some UK customers about the intrusion it detected on December 22?",
     options: ["Its mobile network was down for a week", "Fewer than 25,000 customers had information accessed, which for some included bank account numbers and sort codes", "All 28 million customers had passwords stolen", "Ransomware encrypted its billing systems"],
     answer: 1,
     explain: "Vodafone says fewer than 25,000 UK customers were affected and the data varies by person. A customer notice listed partial card details and bank account numbers with sort codes, but not banking logins, passwords or PINs."},
    {q: "After the MSPbots breach, what are MSPs being told to do?",
     options: ["Update the MSPbots agent to the latest version", "Revoke every API key, token and app permission ever granted to MSPbots and hold off reconnecting", "Change their own Microsoft 365 admin password only", "Nothing, because no data was accessed"],
     answer: 1,
     explain: "MSPbots asked current and former customers to revoke all access. Huntress saw stolen Microsoft 365 app secrets abused and disabled more than 1,000 MSPbots apps."},
    {q: "How did an intruder get into the Apache Software Foundation's internal systems, according to its disclosure?",
     options: ["By phishing a board member", "Through a public Apache Syncope demo that handed out admin logins, combined with a connector that lets admins run commands", "By poisoning an Apache release on Maven Central", "Through a stolen GitHub token for the httpd project"],
     answer: 1,
     explain: "The demo gave visitors administrator credentials, and CVE-2026-149407 in the bundled ConnId CMD connector let an admin run operating system commands. The ASF says it has found no sign that project releases were affected."},
    {q: "Why isn't turning off modelines a complete fix for the Vim flaw CVE-2026-160591?",
     options: ["Modelines can't be turned off", "The same sandbox gap can also be reached through a crafted tags file", "The flaw is in the graphical version only", "It needs root to exploit"],
     answer: 1,
     explain: "The fix in patch 9.2.1608 blocks key codes from being set in a modeline or the sandbox. Without it, a crafted tags file can still trigger the bug, so updating is the real fix."},
    {q: "What did Italy's CSIRT report on December 26 about the Windows SMB signing flaw CVE-2026-126983?",
     options: ["That Microsoft had shipped a patch", "That it is being actively exploited, even though Microsoft still has no fix", "That it only affects Windows XP", "That it was a false alarm"],
     answer: 1,
     explain: "ACN's CSIRT reported in-the-wild exploitation. Until Microsoft ships a patch, the mitigations are enforcing SMB encryption or removing AES-GMAC from the signing algorithm order."}
  ]
};
