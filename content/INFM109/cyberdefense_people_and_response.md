---
title: People, Monitoring, and Response
course: INFM109
---

# People, Monitoring, and Response

This page covers the human layer of defense in depth, plus the monitoring and response that span every layer.

## Building a Security Culture

Technology alone cannot provide complete protection. Organizations must also focus on:

- **Security awareness training**: Regular education about current threats and best practices
- **Clear policies**: Well-defined security policies that are communicated and enforced
- **Incident reporting**: Encouraging employees to report suspicious activities
- **Continuous improvement**: Regular review and update of security practices

## Verification Habits

Phishing and deepfakes work by creating urgency and trust. The defense is to slow down and verify.

- Hover over links and sender addresses before clicking
- Be suspicious of urgency, secrecy, or pressure ("wire this today, don't tell anyone")
- Verify unusual requests through a _separate, known channel_ - call the number you already have, not the one in the message
- Report suspicious messages - one report can protect everyone else who received it

## Threat Intelligence

**Threat intelligence** = Evidence-based knowledge about current and emerging security threats, including their context, mechanisms, indicators, implications, and action-oriented advice.

### Using CISA Resources

The [**Cybersecurity and Infrastructure Security Agency (CISA)**](https://www.cisa.gov/news-events/cybersecurity-advisories) provides free threat intelligence and security advisories to help organizations stay informed about current threats.

## Analyzing a CISA Security Advisory

~.focusContent.exercise

_This exercise is due in class. We will do it together._

**Check-in: CISA Analysis**

<figure>
  <img
    src="images/french-fridge-hack.jpg"
    alt="French fridge hack"
    style="width: 100%;height: auto;"
  />
</figure>

Analyze the following advisory: [ICSA-26-328-03](https://www.cisa.gov/news-events/ics-advisories/icsa-26-328-03).

1. **Device/System type**: What kind of system is affected (e.g., personal computers, corporate systems, industrial control systems), and what kind of business would use it?

2. **Consequences**: What could an attacker do if they exploit this vulnerability - what might an attack look like for this particular device? (Hint: consider the image above.)

3. **Network access**: Why would the affected devices need to be connected to a network at all (what is the benefit)?

4. **Mitigation**: If units have to be connected, how can it be done more safely?

5. **CWE**: Which link would I follow to learn more about the general type of weakness behind this vulnerability?

<!--

Answer key

1. Device/System type: An industrial control system: a system manager that controls commercial refrigeration. It's used by businesses like supermarkets and grocery stores. The advisory lists the Commercial Facilities sector.
2. Consequences: An attacker could make the device run any commands they choose (take control of it). At minimum, they could crash and restart its web server. For this device, that could mean changing refrigeration settings such as temperatures, turning off alarms, or shutting down cooling. The business could then lose stock to spoiled food and face health risks. Accept any reasonable real-world effect on refrigeration.
3. Network access: The benefit is that a system manager can control the refrigeration units from a central location. Nobody has to go on-site to change settings.
4. Mitigation: Any one of these:

- Don't connect the device directly to the Internet, so outside attackers can't reach it.
- Use a VPN for remote access, so only trusted users can connect.
- Turn on Strict Mode, which adds extra security protections.
- Update to version 5.5.x once it's released, which fixes the flaw itself.

5. CWE: The CVE link: "View CVE Details" at the bottom of the expanded section, which goes to cve.org.

-->

/~

## Continuous Monitoring

**Continuous monitoring** is essential because:

- New threats emerge daily
- Attack techniques constantly evolve
- Systems and configurations change over time
- Early detection reduces impact

**Key monitoring activities:**

- **Log analysis**: Review system and security logs for suspicious activity
- **Vulnerability scanning**: Regular checks for known security weaknesses
- **Patch management**: Apply updates that fix known vulnerabilities
- **Threat hunting**: Proactive searching for signs of compromise
- **Security metrics**: Track security performance and improvement over time

## Incident Response

**Incident response** = The planned process for handling a security breach. The plan is written _before_ an attack, not during one.

1. **Prepare**: Write the plan, assign roles, keep backups ready
2. **Detect**: Confirm something is wrong and how far it has spread
3. **Contain**: Stop the spread - e.g. disconnect infected machines, disable compromised accounts
4. **Recover**: Remove the threat, restore from backups, return to normal operations
5. **Learn**: Review what happened and fix the gap that allowed it

## Matching Attacks to Defenses

~.focusContent.exercise

**Check-in: Attacks and Defenses**

_This exercise is due in class, prior to leaving._ You will do this on your own, but feel free to ask questions - if you don't know then other probably have questions as well.

Match each attack to the defense that best stops it. Each letter is used once.

**Attacks**

1. Ransomware encrypts every file on a company's file server.
2. An attacker on public coffee shop Wi-Fi reads the traffic between users and the websites they visit.
3. An employee enters their password on a fake login page, and the attacker now has the correct password.
4. A password leaked in one site's data breach is tried on the same user's email, bank, and work accounts.
5. The "CEO" appears on a video call and urgently asks the finance team to wire money to a new account.
6. A customer support employee downloads the entire customer database before quitting.
7. A user edits their login token to change `"admin": false` to `"admin": true`.
8. An attacker breaks in through an old file-sharing service that nobody at the company uses anymore.
9. An attacker types `1' OR 1=1-- -` into a search box and gets back every user in the database.

**Defenses**

- A. Least privilege
- B. Backups following the 3-2-1 rule
- C. Signed tokens
- D. HTTPS (encryption in transit)
- E. Password manager
- F. Minimize the attack surface
- G. Multi-factor authentication
- H. Input validation
- I. Verify through a separate, known channel

<!--

Answer key

1. B - Restore from backups; an offline copy is out of the ransomware's reach.
2. D - HTTPS encrypts the traffic, so the attacker in the middle can't read it.
3. G - The password alone isn't enough without the second factor.
4. E - A unique password for every account means one breach doesn't unlock the others.
5. I - Call the CEO back at a known number before sending money.
6. A - A support role shouldn't have access to export the whole database.
7. C - The server's signature check fails, so the tampered token is rejected.
8. F - A service that isn't running can't be attacked.
9. H - Validating input (and using parameterized queries) stops the injected SQL from running.

-->

/~

## Key Takeaways

Effective cybersecurity defense requires:

- **Early integration**: Implement security from the beginning (shift left)
- **Appropriate access**: Give users only the access they need (least privilege)
- **Strong technical controls**: Use hashing, encryption, MFA, and backups appropriately
- **Active monitoring**: Stay informed about current threats and vulnerabilities
- **Prepared response**: Have an incident response plan before you need it
- **Layered approach**: Implement multiple complementary security measures
- **Organizational commitment**: Build security into company culture and processes

Remember: Security is not a destination but an ongoing process that requires constant attention, adaptation, and improvement.
