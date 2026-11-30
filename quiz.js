const quiz = {
  week: "2026-11-30",
  title: "Week of November 30",
  questions: [
    {q: "How did attackers first get into easyDNS's systems, according to the company?",
     options: ["A phishing email to the CEO", "An internal monitoring system that let them run commands on servers", "A stolen customer password", "A vulnerable WordPress plugin"],
     answer: 1,
     explain: "easyDNS says the intrusion began on November 25 through an internal monitoring system, after which attackers copied customer tables and read stored AWS keys."},
    {q: "What made the RubyGems.org metadata flaw especially dangerous?",
     options: ["It only affected gems with no maintainers", "Any push-capable API key holder could trigger it, even without owning the gem name", "It required physical access to the registry servers", "It only worked on Ruby 1.8"],
     answer: 1,
     explain: "The malicious regex was processed before the registry checked gem-name ownership, so any account with push rights could reach it."},
    {q: "What unusual AI feature does the 'Godfather Tech' Android malware kit include?",
     options: ["It writes phishing emails in 56 languages", "It uses a language model to rank victims by how much money they appear to have", "It generates deepfake voice calls to banks", "It uses AI to bypass Google Play review"],
     answer: 1,
     explain: "CloudSEK found an AI step that profiles infected victims financially so operators can prioritize the wealthiest."},
    {q: "Where did the New Balance Japan data leak actually happen?",
     options: ["In New Balance's US headquarters", "At PLAID's KARTE customer-analytics platform used by about 570 companies", "On a stolen employee laptop", "In a misconfigured payment gateway"],
     answer: 1,
     explain: "PLAID says an attacker reached the KARTE management console from November 13, exposing data that client companies such as New Balance Japan had sent to it."},
    {q: "Jagex says which of these may have been accessed in the RuneScape breach?",
     options: ["Payment card numbers", "Email addresses, authenticator token information and hashed passwords", "Players' home addresses", "In-game item databases"],
     answer: 1,
     explain: "Jagex reset all authentication tokens and told players to change passwords; it found no evidence that payment or game data was exposed."}
  ]
};
