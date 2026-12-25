const quiz = {
  week: "2026-12-21",
  title: "Week of December 21",
  questions: [
    {q: "What does the critical Keycloak flaw CVE-2026-127227 let an attacker do?",
     options: ["Read encrypted passwords from the database", "Log in as another user, even an admin, after a brokered login", "Crash the server with one request", "Steal TLS certificates"],
     answer: 1,
     explain: "After an external identity-provider login, Keycloak doesn't track which user it was for. An attacker with a brokered account and a victim's username can sign in as that user without their password or MFA."},
    {q: "How does the GPUScope research attack work out which site is open in another browser tab?",
     options: ["It reads the browser history", "It times tiny GPU jobs that share a queue with other tabs", "It listens to the microphone", "It intercepts DNS lookups"],
     answer: 1,
     explain: "All tabs share one GPU queue. Delays in GPUScope's own tiny jobs reveal what other tabs are drawing, and a machine learning model matches the pattern to known sites."},
    {q: "Until PaperCut ships fixes on December 28, what does it tell NG/MF customers to do about the zero-day attacks?",
     options: ["Nothing, the attacks are only theoretical", "Block public internet access to the servers and look for signs of compromise", "Uninstall PaperCut Mobility Print", "Reset every printer to factory settings"],
     answer: 1,
     explain: "There are no CVEs or patches yet. PaperCut says to cut public access, including through reverse proxies, and check for rogue admin accounts, odd plugins and edited logs."},
    {q: "What does Eurostar say was NOT compromised in its supplier-app breach?",
     options: ["Names and email addresses", "Booking references", "Payment, passport and password information", "Travel dates and routes"],
     answer: 2,
     explain: "Eurostar says payment, passport and password data were safe, but names, emails and December journey details may have been exposed, which is ideal material for scams."},
    {q: "Why does the PartyLine card skimmer use WebRTC to send stolen card data?",
     options: ["It is faster than HTTPS", "It can slip past Content Security Policies and tools that watch normal web traffic", "It encrypts data with the victim's own key", "Browsers require it on payment pages"],
     answer: 1,
     explain: "Data leaving over WebRTC isn't an ordinary web request, so it can evade CSP and traffic monitoring. As Guardio puts it, a checkout page has no reason to open a WebRTC connection."}
  ]
};
