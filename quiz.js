const quiz = {
  week: "2026-12-07",
  title: "Week of December 7",
  questions: [
    {q: "What did Huntress see attackers do on IIS servers hit through the NemesIIS flaw (CVE-2026-142748)?",
     options: ["Encrypt the servers with ransomware only", "Plant web shells and miners and steal ASP.NET machine keys", "Wipe the servers' disks", "Change DNS records to redirect visitors"],
     answer: 1,
     explain: "Huntress counted more than 2,200 compromised hosts with web shells, cryptocurrency miners and an in-memory tool that steals ASP.NET machine keys."},
    {q: "Which file did Fortinet list as a sign that FortiManager was compromised through CVE-2026-147577?",
     options: ["/tmp/a_auth_keys.bak", "/etc/fortinet/backdoor.sh", "/var/log/admin.old", "/root/.ssh/id_rsa.pub"],
     answer: 0,
     explain: "Fortinet's indicators include a file named a_auth_keys.bak in /tmp, along with attacker IP addresses."},
    {q: "How did the attacker behind GitHub's May breach first get in?",
     options: ["A phished admin password", "A malicious automatic update to an employee's VS Code extension", "An exposed database backup", "A flaw in GitHub Actions runners"],
     answer: 1,
     explain: "An employee's Nx Console extension received a poisoned update, and the stolen credentials led to about 4,300 private internal repositories being copied."},
    {q: "What made the new Paragon spyware strain found on a Thai opposition leader's iPhone unusual?",
     options: ["It only ran on jailbroken phones", "It was built to survive iOS updates", "It spread to contacts by SMS", "It came from an App Store app"],
     answer: 1,
     explain: "Citizen Lab says it modified operating system files so it could be reinstalled easily and persist across updates."},
    {q: "Which ransomware brands do investigators link to Chaos, whose members were arrested in Ukraine this week?",
     options: ["LockBit and Conti", "Royal and BlackSuit", "Akira and Qilin", "REvil and DarkSide"],
     answer: 1,
     explain: "German investigators see Chaos as the successor to Royal and BlackSuit, linked to more than 670 victims and over $500 million in ransom demands."}
  ]
};
