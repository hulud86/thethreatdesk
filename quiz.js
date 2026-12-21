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
    {q: "Which service did bpost's cyberattack knock out, leaving many Belgian webshops stuck before Christmas?",
     options: ["Parcel lockers", "Post office counters", "Shipping Manager, used to create parcel labels", "International mail sorting"],
     answer: 2,
     explain: "Shipping Manager went offline, so retailers that rely on it couldn't create labels. Post offices, lockers and parcels already in the network kept working."},
    {q: "What does Eurostar say was NOT compromised in its supplier-app breach?",
     options: ["Names and email addresses", "Booking references", "Payment, passport and password information", "Travel dates and routes"],
     answer: 2,
     explain: "Eurostar says payment, passport and password data were safe, but names, emails and December journey details may have been exposed, which is ideal material for scams."},
    {q: "According to Chainalysis, roughly how much cryptocurrency was stolen in 2026?",
     options: ["About $1.5 billion", "About $3.5 billion", "More than $10 billion", "About $25 billion"],
     answer: 2,
     explain: "It is a record, driven largely by a $6.4 billion theft from Binance in October. Suspected North Korean hackers were tied to nearly $8 billion."}
  ]
};
