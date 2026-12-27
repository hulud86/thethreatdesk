const quiz = {
  week: "2026-12-21",
  title: "Week of December 21",
  questions: [
    {q: "How did the hidden backdoor in Debian's anacron package (CVE-2026-159651) decide when to run code as root?",
     options: ["It waited for a specific network packet", "It ran a 4 KB file in /tmp whose name was time-based and whose SHA-256 hash matched a hidden value", "It ran any script placed in /etc/cron.daily", "It triggered when a user typed a secret password at login"],
     answer: 1,
     explain: "Anacron looked for a predictably named 4 KB file in /tmp and executed it as root only if its hash matched a value hidden in an error string, while hiding the job from normal logs."},
    {q: "Why does Nexi say stolen card data alone may not be enough for some fraud?",
     options: ["The cards were all expired", "Payments that require strong customer authentication, like app approval or a fingerprint, still block the thief", "The CVVs were encrypted", "Nexi cancelled every card"],
     answer: 1,
     explain: "Strong customer authentication stops many payments, but card data with CVVs can still be abused where that check is skipped, and contact details make phishing easier."},
    {q: "Until PaperCut ships fixes on December 28, what does it tell NG/MF customers to do about the zero-day attacks?",
     options: ["Nothing, the attacks are only theoretical", "Block public internet access to the servers and look for signs of compromise", "Uninstall PaperCut Mobility Print", "Reset every printer to factory settings"],
     answer: 1,
     explain: "There are no CVEs or patches yet. PaperCut says to cut public access, including through reverse proxies, and check for rogue admin accounts, odd plugins and edited logs."},
    {q: "How did attackers get into Singapore NHG Health's CRM system holding data on 1.1 million people?",
     options: ["Through a phishing email to a doctor", "Through a weakness in a patient feedback survey app and a misused session key", "By guessing an admin password", "By bribing an employee"],
     answer: 1,
     explain: "Investigators traced three intrusions in August and September to a feedback survey application. Names, NRIC numbers and chronic disease codes were exposed, but not medical records."},
    {q: "Why does the PartyLine card skimmer use WebRTC to send stolen card data?",
     options: ["It is faster than HTTPS", "It can slip past Content Security Policies and tools that watch normal web traffic", "It encrypts data with the victim's own key", "Browsers require it on payment pages"],
     answer: 1,
     explain: "Data leaving over WebRTC isn't an ordinary web request, so it can evade CSP and traffic monitoring. As Guardio puts it, a checkout page has no reason to open a WebRTC connection."}
  ]
};
