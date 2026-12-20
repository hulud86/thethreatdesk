const quiz = {
  week: "2026-12-14",
  title: "Week of December 14",
  questions: [
    {q: "How did the attacker behind 1Password's breach first get malware onto a developer's computer?",
     options: ["A malicious browser extension", "A coding exercise sent by a fake recruiter", "A poisoned npm package", "A phishing email posing as GitHub"],
     answer: 1,
     explain: "A fake recruiter on LinkedIn sent a coding test for a backend role. The developer ran it on a personal computer, and the attacker pivoted over SSH to a corporate machine."},
    {q: "What let anyone forge login sessions for Govee's smart home devices?",
     options: ["A default admin password on every device", "An open Bluetooth pairing mode", "A hard-coded, easily guessed key used to verify sessions", "An unencrypted firmware update channel"],
     answer: 2,
     explain: "Govee's app checked sessions with a hard-coded symmetric key. A researcher showed he could silently add himself to other people's lights, kettles and hose timers."},
    {q: "What did Germany's BSI do after sinkholing the Keenadu Android backdoor?",
     options: ["Remotely wiped infected tablets", "Pushed pop-up warnings to infected devices", "Published owners' names to warn them", "Forced a Google Play update"],
     answer: 1,
     explain: "The BSI used the redirected command channel to show warnings on about 4,000 devices. The pop-ups alert owners but don't remove the firmware-level malware."},
    {q: "How old was the Oracle WebLogic flaw attackers used to breach UK tax agency HMRC in 2023?",
     options: ["Weeks old, a zero-day", "About one year", "Public since 2017", "Public since 2010"],
     answer: 2,
     explain: "CVE-2017-10271 had been public for years. HMRC accepted the risk because of a planned data center move that slipped, and 8.5 million people's records were taken."},
    {q: "What is the first thing a Hostile Harbor phishing kit does after a victim approves the MFA prompt?",
     options: ["Encrypts the mailbox", "Registers its own code-only authenticator, often named NO_DEVICE", "Changes the account password", "Deletes the victim's sent mail"],
     answer: 1,
     explain: "Within about 18 seconds it adds a TOTP authenticator that survives password resets, giving the attacker lasting access."}
  ]
};
