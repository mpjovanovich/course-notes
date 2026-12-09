---
title: Defense in Depth and Security Principles
course: INFM109
---

# Defense in Depth and Security Principles

## Layered Security (Defense in Depth)

Effective cybersecurity requires multiple layers of protection:

- **Physical layer**: Secure facilities, locked server rooms, badge access
- **Network layer**: Firewalls, intrusion detection systems, network segmentation
- **System layer**: Antivirus software, system hardening, patch management
- **Application layer**: Secure coding, input validation, application firewalls
- **Data layer**: Encryption, access controls, data classification
- **Human layer**: Security training, awareness programs, clear policies

No single layer is perfect; if one fails, the next should stop the attacker.

## Shift Left

<figure>
  <img src="images/shift-left.webp" alt="Shift Left" />
  <figcaption>Note: this image focuses on the term "testing" but we're talking about all types of security activities at each of these stages.</figcaption>
</figure>

**Basic concept**: Security should not be an afterthought; it should be considered at the very start of all IT-related activities.

The term "shift left" refers to moving security considerations earlier in any process - whether that's software development, system design, or business planning.

### What does "shift left" look like for different IT professions?

**System administrators**:

- Design security into system architecture
- Implement security controls during initial setup
- Plan for security monitoring from day one

**Business analysts**:

- Communicate with the teams building software to ensure that security best practices are understood.
- Include security requirements in initial project specifications
- Consider security implications during business process design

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

## Secure by Default

**Secure by default** = A system should be safe in its starting configuration. Extra access is turned on deliberately, not turned off as an afterthought.

### 1. Principle of Least Privilege

**Principle of Least Privilege** = Users and systems should be given only the minimum levels of access needed to perform their job functions.

- _Use Role Based Access Control (RBAC)_:
  - Grant access and permissions to groups of users based on their role.
- _Hide protected content_:
  - Don't show buttons or links to inaccessible functionality in UI
  - URLs should show as "not found" to unauthenticated users, or reroute to login page.
- _Restrict data access and modification_:
  - Applications themselves have permissions on them, just like users.
    - Don't give an application elevated permissions to modify data in a file or database (never give "admin" permissions!)
    - Don't let "Application A" modify data in "Application B's" file or database.

### Least Privilege in Practice: File Permissions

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

### 2. Minimize the Attack Surface

**Attack surface** = Every point where an attacker could try to get into a system.

- Only _expose_ (open to the public Internet) parts of an application that need to be public
- Turn off unused features and services
- Uninstall unneeded software

### 3. Limit the Blast Radius

**Blast radius** = How much damage an attacker can do once one piece of a system is compromised.

- Short-lived authentication _tokens_: a stolen token is only useful for a short window
- _Network segmentation_: a compromised office laptop can't reach the payroll database

## Defense in Depth by Example

<figure>
  <img src="images/defense_in_depth.svg" alt="Defense in depth" style="width: 100%;height: auto;" />
</figure>

~.focusContent.exercise

**Analyzing Defense for an IT System**

IT systems have "layers", and each need protected.

What might a vulnerability look like at each of the layers in the image above? How might we protect the layer?

/~
