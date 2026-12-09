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

**Key takeaways**: Even tiny changes in data produce completely different hashes, making it easy to detect if data has been modified.

Hashing is a one-way function: you can't get the original data back from the hash.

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

**Key takeaway**: Encryption is reversible to those who know the secret key for the encryption algorithm.

/~

## Authentication

### Multi-Factor Authentication (MFA)

**Multi-factor authentication** = Requiring two or more types of proof to log in:

- Something you know (password)
- Something you have (phone, security key)
- Something you are (fingerprint, face)

With MFA, a stolen password alone is no longer enough.

### Password Managers

Available for free from many vendors, and also built into many operating systems.

Third party vendors (LastPass, Dashlane, 1Password, etc.) have the advantage of being available on many devices via apps and browser extensions.

- Only one master password to remember
- Provide easy way to generate and store a unique, strong password for every account
- One breached site doesn't unlock your other accounts (_credential stuffing_)

## Backups

Backups are the main defense against ransomware and disaster recovery.

**3-2-1 rule**:

- **3** copies of the data
- **2** different types of storage
- **1** copy offsite or offline - out of reach of ransomware on the network

~.focusContent.lookout

**Time to Recover**:

Regularly ask yourself: "If my computer crashed right now:"

- How long would it take to get back up and running?
- How much data would I lose?

You should be able to bring up a new computer and have it functioning the same as your old one within an afternoon.

This same principle applies to your company's IT system, and the technology that you'll be working with.

/~
