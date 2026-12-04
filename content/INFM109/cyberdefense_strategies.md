---
title: Cyber Defense Strategies
course: INFM109
---

# Cyber Defense Strategies

## Layered Security (Defense in Depth)

Effective cybersecurity requires multiple layers of protection:

- **Physical layer**: Secure facilities, locked server rooms, badge access
- **Network layer**: Firewalls, intrusion detection systems, network segmentation
- **System layer**: Antivirus software, system hardening, patch management
- **Application layer**: Secure coding, input validation, application firewalls
- **Data layer**: Encryption, access controls, data classification
- **Human layer**: Security training, awareness programs, clear policies

No single layer is perfect; if one fails, the next should stop the attacker.

## Security Principles

### Shift Left

<figure>
  <img src="images/shift-left.webp" alt="Shift Left" />
  <figcaption>Note: this image focuses on the term "testing" but we're talking about all types of security activities at each of these stages.</figcaption>
</figure>

**Basic concept**: Security should not be an afterthought; it should be considered at the very start of all IT-related activities.

The term "shift left" refers to moving security considerations earlier in any process - whether that's software development, system design, or business planning.

#### What does "shift left" look like for different IT professions?

**Software developers**:

- According to NIST: The cost of correcting a software vulnerability during the development phase is approximately 30-60 times less than the cost of fixing the vulnerability after the program has gone to production
- Implement security reviews during code development
- Use automated security testing tools
- Follow secure coding practices from project start

~.focusContent.demo

Let's take a look at the security alerts for this application:

[Game of Life Application](https://mpj-game-of-life.web.app/)

<figure>
  <img src="images/dependabot-alert.png" alt="Dependabot alert" />
</figure>

[Related Security Alerts](https://github.com/mpjovanovich/life_react/security/dependabot/16)

\*Note: Only instructor can see this - has to be logged in.

/~

**System administrators**:

- Design security into system architecture
- Implement security controls during initial setup
- Plan for security monitoring from day one

**Business analysts**:

- Communicate with the teams building software to ensure that security best practices are understood.
- Include security requirements in initial project specifications
- Consider security implications during business process design

### Secure by Default

**Secure by default** = A system should be safe in its starting configuration. Extra access is turned on deliberately, not turned off as an afterthought.

- e.g. A router with a unique printed password vs. "admin/admin" on every device

Three principles, in priority order:

1. Least privilege
2. Minimize the attack surface
3. Limit the blast radius

#### 1. Principle of Least Privilege

**Principle of Least Privilege** = Users and systems should be given only the minimum levels of access needed to perform their job functions.

Examples:

- _Role Based Access Control (RBAC)_: e.g. student, instructor, admin roles
- UI should not make visible functionality that users of a particular role don't need to see.
- _Protected pages_ should show as "not found" to unauthenticated users, or reroute to login page.
- Database admin vs read/write vs readonly user

#### Least Privilege in Practice: File Permissions

File and directory permissions are a fundamental security control that determines who can access what resources.

**Basic permission types:**

- **Read (r)**: View file contents or list directory contents
- **Write (w)**: Modify file contents or create/delete files in directory
- **Execute (x)**: Run a file as a program or enter a directory

When might we want to make a file read-only? Read/write? Executable?

~.focusContent.demo

**Permissions Demonstration**

The Linux permissions model breaks the permission for each file into three parts:

- Owner (first number)
- Group (second number)
- Other (third number)

Each number is a sum: read = 4, write = 2, execute = 1.

- `644` = `-rw-r--r--` (owner read/write, everyone else read)
- `444` = `-r--r--r--` (read-only for everyone)

Windows also has the concept of "read-only" files. We can check if a file is read-only by right clicking on it and selecting "properties".

```bash
# Create a sample file and check its permissions
echo "Sensitive company information" > sensitive.txt
ls -l sensitive.txt

# Make the file read-only for everyone
chmod 444 sensitive.txt
ls -l sensitive.txt

# Try to modify the file - this should fail
echo "Additional data" >> sensitive.txt

# Restore write permissions to demonstrate the concept
chmod 644 sensitive.txt
echo "Additional data" >> sensitive.txt
cat sensitive.txt
```

**Key takeaway**: Proper permissions prevent unauthorized access and modifications to critical files.

/~

#### 2. Minimize the Attack Surface

**Attack surface** = Every point where an attacker could try to get into a system.

- Only _expose_ (open to the public Internet) parts of an application that need to be public
- Turn off unused features and services
- Uninstall unneeded software

#### 3. Limit the Blast Radius

**Blast radius** = How much damage an attacker can do once one piece of a system is compromised.

- Short-lived authentication _tokens_: a stolen token is only useful for a short window
- _Network segmentation_: a compromised office laptop can't reach the payroll database

## Technical Controls

### Hashing and Encryption

Two fundamental cryptographic technologies that serve different purposes in cybersecurity.

#### Key Differences Between Hashing and Encryption

| Aspect         | Hashing          | Encryption              |
| -------------- | ---------------- | ----------------------- |
| **Purpose**    | Verify integrity | Protect confidentiality |
| **Reversible** | No               | Yes (with key)          |

#### Hashing

**Purpose**: Verify the integrity of data (ensure it hasn't been changed).

**How it works**: Converts data into a fixed-length string (hash) that is effectively unique to the original data. The process cannot be reversed.

**Use cases**:

- Storing passwords securely
- Verifying file integrity
- Digital signatures
- Detecting unauthorized changes to data

~.focusContent.note

Recall the Have I Been Pwned password checker. It never sends your password over the Internet - only the first few characters of its hash.

/~

~.focusContent.demo

**Hashing Demonstration**

```bash
# Create two files with very similar content
echo "Data to be hashed." > file1.txt
echo "data to be hashed." > file2.txt

# Generate MD5 hashes - note how different they are
md5sum file1.txt
md5sum file2.txt

# Show that identical files produce identical hashes
cp file1.txt file1_copy.txt
md5sum file1.txt file1_copy.txt
```

**Key takeaway**: Even tiny changes in data produce completely different hashes, making it easy to detect if data has been modified.

\*MD5 is fine for a demo, but too weak for storing passwords. Real systems use slow hashing algorithms designed for passwords (e.g. bcrypt).

/~

#### Encryption

**Purpose**: Protect data from unauthorized viewers during storage or transmission.

**How it works**: Converts readable data (plaintext) into unreadable data (ciphertext) using a key. The process can be reversed with the correct key.

**Data at rest** (stored):

- Sensitive files on disk
- Full-device encryption on laptops and phones
- Backups and archives

**Data in transit** (moving across a network):

- HTTPS (the padlock in the browser) - defends against man-in-the-middle attacks
- Encrypted email and messaging

~.focusContent.demo

**Encryption Demonstration**

```bash
# Create a sample file
echo "This is confidential data." > confidential.txt

# Encrypt the file using GPG
gpg -c confidential.txt

# Remove the original unencrypted file
rm confidential.txt

# Show that the encrypted file is unreadable
cat confidential.txt.gpg

# Decrypt the file back to readable format
gpg -o confidential.txt -d confidential.txt.gpg
cat confidential.txt
```

**Key takeaway**: Encryption makes data unreadable without the proper key, but it's reversible.

/~

#### Signed Tokens

A **signature** verifies that data came from who it claims and hasn't been changed.

**Tokens** are a way to pass data between the client (web browser) and server (web application). The token is essentially a message that has a tampering detection mechanism built in.

Imagine that you have a website that requires a login. Here's how it works:

1. User logs in with username and password
2. Server creates a token with user information (like roles and permissions)
3. Server **signs** the token (creates a hash using its own secret key)
4. Client stores the token and sends it back to the server every time that it requests a page from the site
5. Server verifies the signature to ensure the token hasn't been tampered with

The server might then, as with Role Based Access Control, check the token to see if the user has the appropriate permissions to access the requested page.

**Key point**: Only the server with the secret key can create a valid signature and check whether its original contents have been tampered with.

~.focusContent.exercise

**Daily Quiz 1: JSON Web Tokens**

In this exercise we will visit [jwt.io](https://jwt.io). We will create a JWT token and see how tampering detection works.

1. On the "JWT Encoder" tab, enter the following information into the "Payload" area:

```json
{
  "id": "123",
  "name": "Awesome User",
  "admin": false
}
```

Copy the text from the "JSON WEB TOKEN" area on the right. This is the signed token that was generated with the server's secret key in the "SECRET" area.

2. On the "JWT Decoder" tab, paste the token you copied in the previous step into the text area. You should see the three fields from step 1.

What this is showing is that the client can send this token to the server, and it can both reassemble the original information and tell that nothing has been changed. We see the message "Signature Verified".

<figure>
  <img src="images/jwt_verified.png" alt="JWT Verified" />
</figure>

_Take a screenshot of this section._

3. Now let's try to tamper with the token. Even though the text from the original token isn't human readable by default, it's very easy to see the information in plaintext using tools like [this one](https://emn178.github.io/online-tools/base64_decode.html).

The snippet below is an altered version of the original token that sets the `admin` field to `true`. This represents a malicious user trying to gain elevated privileges.

Copy and paste this into the "JSON WEB TOKEN" area on the "JWT Decoder" tab.

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjEyMyIsIm5hbWUiOiJBd2Vzb21lIFVzZXIiLCJhZG1pbiI6dHJ1ZX0._tStqR0CWzn2KzGKA-NGyJGIN92dasCzQoarfR4mEnE
```

Note that the "DECODED PAYLOAD" section shows the tampered information; however the "Signature Verified" message is now "Invalid Signature".

This is because the web server again uses its secret key to verify the signature. It can tell that the information, when hashed with its secret key, does not match the signature in the token. Even a tiny change to the data creates a completely different hash, just like we saw in our earlier hashing demonstration.

<figure>
  <img src="images/jwt_tampered.png" alt="JWT Tampered" />
</figure>

_Take a screenshot of this section._

/~

### Authentication

#### Multi-Factor Authentication (MFA)

**Multi-factor authentication** = Requiring two or more types of proof to log in:

- Something you know (password)
- Something you have (phone, security key)
- Something you are (fingerprint, face)

A stolen password alone is no longer enough.

- Authenticator apps and security keys are stronger than SMS codes, which can be stolen by _SIM swapping_ (tricking a phone carrier into moving your number to the attacker's phone).

#### Password Managers

- Generate and store a unique, strong password for every account
- One breached site doesn't unlock your other accounts (_credential stuffing_)
- Only one master password to remember

### Backups

Backups are the main defense against ransomware: if data can be restored, there's no reason to pay the ransom.

**3-2-1 rule**:

- **3** copies of the data
- **2** different types of storage
- **1** copy offsite or offline - out of reach of ransomware on the network

Backups are only useful if restoring them works. Test restores regularly.

## People and Process

### Building a Security Culture

Technology alone cannot provide complete protection. Organizations must also focus on:

- **Security awareness training**: Regular education about current threats and best practices
- **Clear policies**: Well-defined security policies that are communicated and enforced
- **Incident reporting**: Encouraging employees to report suspicious activities
- **Continuous improvement**: Regular review and update of security practices

### Verification Habits

Phishing and deepfakes work by creating urgency and trust. The defense is to slow down and verify.

- Hover over links and sender addresses before clicking
- Be suspicious of urgency, secrecy, or pressure ("wire this today, don't tell anyone")
- Verify unusual requests through a _separate, known channel_ - call the number you already have, not the one in the message
- Report suspicious messages - one report can protect everyone else who received it

## Monitoring and Response

### Threat Intelligence

**Threat intelligence** = Evidence-based knowledge about current and emerging security threats, including their context, mechanisms, indicators, implications, and action-oriented advice.

#### Using CISA Resources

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

### Continuous Monitoring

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

### Incident Response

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
