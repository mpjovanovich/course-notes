# Notes

## Definitely

- **Secure by default:** Too many terms. Rank them by priority and organize them.
- **Defense in depth:** Make the Excalidraw drawing clearer, or drop it.

## Possibly

- **Deepfakes:** Add the Reddit / University of Zurich unauthorized AI persuasion study.
  - The researchers used made-up identities and reported that AI comments were much more persuasive than human ones.
  - More ethical research confirms that people can't tell bot comments from human ones. Platforms now detect bots from wider signals (profile image, VSS text [confirm term], post timing) instead of what the comment says.
  - Sources:
    - https://www.science.org/content/article/unethical-ai-research-reddit-under-fire
    - https://incidentdatabase.ai/reports/5093/
- **Job interview fraud:** Add to the social influence or deepfake notes. The fraud runs both ways, over video:
  - Fake interviewers collect candidates' personal information.
  - Fake candidates are presented to employers.
- **Social influence (optional):** Consider adding Google's Influence Operations Bulletin, Q1 2026. Google removed 867 YouTube channels tied to a Russian consulting firm's pro-Russia, anti-NATO/Ukraine/West campaign.
  - Check that this fits the COR and doesn't read as a personal agenda.
  - https://blog.google/security/influence-operations-bulletin-q1-2026/

# Demos

- **CWE example (end of last demo):** Replace the EV charger example. It stores passwords in plaintext, which doesn't show the target CWEs well.
- **XSS walkthrough:** Simplify it. Shrink "phase 2" to a brief note and remove the redirect URL.
- **JWT demo:** If we keep this at all it needs more rigging to make it ready to access quickly in lecture.

# Page changes

Where each note above lands on the Module 07 pages. Organizational Challenges and the module index need no change from these notes.

## Cyber Defense Strategies (`cyberdefense_strategies.md`)

- **Secure by default.** No heading uses this name. The idea is mixed into "What does shift left look like for system administrators" and "Principle of Least Privilege": attack surface, exposing, blast radius, short-lived tokens, least privilege, RBAC, protected pages, and database admin / read-write / readonly. Pull those into one short list, ranked, and cut or demote the rest.
- **Defense in depth.** "Layered Security (Defense in Depth)" is only the six-layer bullet list (physical, network, system, application, data, human). The Excalidraw is not on the page. Redraw it so the layers read clearly, or drop the drawing and keep the list.
- **CWE example.** "Daily Quiz 2: CISA Advisory Analysis" is the last activity on this page. It uses [ICS-25-196-03](https://www.cisa.gov/news-events/ics-advisories/icsa-25-196-03) (LITEON EV chargers). The finding is FTP credentials stored in cleartext (CWE-256). That does not match the CWEs the attack pages actually show: CWE-79 on the XSS exercise, the SQL injection demo, and the CWE-269 diagram. Replace the advisory with one that shows one of those.
- **JWT demo.** "Daily Quiz 1: JSON Web Tokens", under Digital Signatures. Decide whether to keep it. If it stays, pre-build the signed token and the tampered token so lecture does not depend on live jwt.io (Encoder tab, Decoder tab, then a separate base64 decoder). The verified and tampered screenshots are already on the page.

## Cybersecurity Threat Landscape (`cybersecurity_threat_landscape.md`)

- **XSS walkthrough.** "Exercise: How to Scam Users 101". Keep Phase 1. Shrink "Phase 2: Phishing" (link text, Bitly, and the PHP spoofed-email block) to a short note that the next step is a phishing email. Remove the redirect payload `my-site.html?q=<img src=x onerror="window.location='https://google.com'">` and leave the alert example.

## Attacking with AI (`cybersecurity_attacking_with_ai.md`)

- **Deepfakes.** Add the Reddit / University of Zurich unauthorized persuasion study to "Deepfakes and Impersonation". The study is about AI comments being more persuasive than human ones, so "Automated Social Engineering" is the other fit if the deepfake heading should stay audio and video. Sources are in the notes above.
- **Job interview fraud.** There is no social-influence section. Add both directions (fake interviewers harvesting candidate data, fake candidates shown to employers) to "Deepfakes and Impersonation", next to CEO fraud and fake identity.
- **Social influence (optional).** Nothing on the pages covers this yet. The nearest existing line is "Social media manipulation campaigns" under Activism and Ideology on `cyberattack_motivations_impact.md`. If it is added, put a short block there or on the AI page, after the COR check in the notes above.
