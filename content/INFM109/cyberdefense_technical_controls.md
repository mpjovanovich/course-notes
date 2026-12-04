---
title: Technical Controls
course: INFM109
---

# Technical Controls

These controls make up most of the network, system, application, and data layers of a defense in depth strategy.

## Hashing vs. Encryption

Two fundamental cryptographic technologies that serve different purposes in cybersecurity.

| Aspect         | Hashing          | Encryption              |
| -------------- | ---------------- | ----------------------- |
| **Purpose**    | Verify integrity | Protect confidentiality |
| **Reversible** | No               | Yes (with key)          |

## Hashing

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

## Encryption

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

## Signed Tokens

A **signed token** is a small piece of data the server gives the browser after login (e.g. `"admin": false`). It is **not hidden** - anyone can read it. It is **tamper-evident** - nobody can change it without getting caught.

How? It's just hashing with a secret ingredient:

1. The server hashes the token **plus a secret only it knows**. The result is the **signature**.
2. The browser sends the token and signature back with every request.
3. The server re-does the hash. If it doesn't match the signature, the token was changed and is rejected.

~.focusContent.demo

<figure>
  <img src="images/jwt_verified.png" alt="JWT with a valid signature" />
  <figcaption>The original token: "Signature Verified"</figcaption>
</figure>

<figure>
  <img src="images/jwt_tampered.png" alt="JWT with an invalid signature" />
  <figcaption>The same token with "admin" changed to true: "Invalid Signature"</figcaption>
</figure>

<!--

Optional live demo on jwt.io:
1. Encoder tab: payload {"id": "123", "name": "Awesome User", "admin": false}
2. Decoder tab: paste the generated token -> "Signature Verified"
3. Decoder tab: paste the tampered token below (admin = true) -> "Invalid Signature"

eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjEyMyIsIm5hbWUiOiJBd2Vzb21lIFVzZXIiLCJhZG1pbiI6dHJ1ZX0._tStqR0CWzn2KzGKA-NGyJGIN92dasCzQoarfR4mEnE

-->

**Key takeaway**:

Think of a tamper-evident seal on a medicine bottle. You can read the label, but if anyone opens the bottle, the broken seal shows it. An attacker can change `"admin": false` to `true` and even hash it again, but without the server's secret they can't produce a signature that matches.

/~

## Authentication

### Multi-Factor Authentication (MFA)

**Multi-factor authentication** = Requiring two or more types of proof to log in:

- Something you know (password)
- Something you have (phone, security key)
- Something you are (fingerprint, face)

A stolen password alone is no longer enough.

- Authenticator apps and security keys are stronger than SMS codes, which can be stolen by _SIM swapping_ (tricking a phone carrier into moving your number to the attacker's phone).

### Password Managers

- Generate and store a unique, strong password for every account
- One breached site doesn't unlock your other accounts (_credential stuffing_)
- Only one master password to remember

## Backups

Backups are the main defense against ransomware: if data can be restored, there's no reason to pay the ransom.

**3-2-1 rule**:

- **3** copies of the data
- **2** different types of storage
- **1** copy offsite or offline - out of reach of ransomware on the network

Backups are only useful if restoring them works. Test restores regularly.
