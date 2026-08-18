# Email, Outlook and Mailbox Support

**Document ID:** SOP-EML-032
**Owner:** Messaging and Collaboration, IT Infrastructure
**Applies to:** All Microsoft 365 mailboxes, shared mailboxes and distribution groups
**Review cycle:** Half-yearly

---

## Scope

This procedure covers Outlook desktop, Outlook on the web, and mobile mail on bank-issued
devices. Mail on personal devices is permitted only through the Outlook mobile app under
Intune management, as set out in SEC-POL-003.

---

## Guided resolution — Outlook will not connect

### Step 1 — Establish whether the problem is Outlook or the mailbox

Ask the user to sign in to Outlook on the web in a browser.

If webmail works, the mailbox and the account are healthy and the fault is with the Outlook
desktop client on that device. Continue to Step 2.

If webmail also fails, the fault is with the account or the mailbox itself. Skip to the
account checks in Step 4.

This single question removes roughly half of all email tickets from the wrong queue, so do
not skip it.

### Step 2 — The repeating password prompt

An Outlook client that asks for a password repeatedly and never accepts it is the most common
email fault, and it is rarely a password problem.

The usual cause is a cached credential that no longer matches the account, most often after a
password change. Have the user close Outlook completely, open Credential Manager from Control
Panel, and remove every entry beginning `MicrosoftOffice` or `MSOpenTech`. Reopening Outlook
prompts once for the current password and then stops.

Be aware that a phone still holding the old password will lock the account out again within
minutes. If the user has changed their password recently, confirm they have also updated it on
their phone and tablet before treating the lockout as resolved. See SOP-IAM-007.

### Step 3 — Outlook is stuck at "Trying to connect" or "Disconnected"

Confirm first that other network services work. If the device is remote, confirm VPN is not
required — Microsoft 365 mail does not require VPN, and a user who believes it does will
report mail as broken whenever VPN is down.

Common error codes:

**0x800CCC0E** — the client cannot reach the mail server. Almost always a local network or
proxy problem rather than a mailbox problem.

**0x8004010F** — the offline address book cannot be downloaded. Usually accompanies a corrupt
local profile; rebuild the profile as in Step 5.

**0x80040154** — a damaged Outlook installation. Repair Office from Apps and Features before
rebuilding anything else.

### Step 4 — Account and mailbox checks

Confirm the account is not locked or expired, following SOP-IAM-007.

Check whether the mailbox is over quota. Standard mailboxes are provisioned at 50 GB. At 90%
the user receives a warning; at 100% they can still receive mail but cannot send. A user who
reports "I can receive but not send" is over quota until proven otherwise.

Quota increases beyond 50 GB require line manager approval and are raised under
`Email > Mailbox > Quota Increase`. Before raising one, ask whether the user has an archive
mailbox enabled — enabling archiving is usually the correct fix and needs no approval.

### Step 5 — Rebuild the Outlook profile

If the account is healthy and webmail works but the desktop client does not, rebuild the
profile.

Close Outlook, open Mail from Control Panel, create a new profile, set it as the default, and
open Outlook. Allow the mailbox to resynchronise fully before judging whether it worked; on a
large mailbox over a remote connection this can take some hours.

Do not delete the old profile until the new one is confirmed working.

---

## Missing or quarantined mail

Mail that a sender says was sent but which never arrived is usually held at the email security
gateway rather than lost.

Users receive a quarantine digest and can release most held messages themselves. Messages
classified as phishing or containing blocked attachment types cannot be released by the user
and require IT Security review under `Security > Email > Quarantine Release`.

Never release a quarantined message on a user's verbal assurance that it is legitimate. The
release decision belongs to IT Security, and a message held as phishing is held for a reason.

Executable attachments, script files and password-protected archives are blocked by policy and
will not be released. Advise the sender to use the approved secure file transfer service
instead.

---

## Shared mailboxes and distribution groups

Access to a shared mailbox is requested under `Email > Shared Mailbox > Access Request` and
requires approval from the mailbox owner, not from the requester's line manager.

Shared mailbox access can take up to sixty minutes to appear in Outlook after it is granted,
because the client caches the permission set. A user reporting that access "did not work" within
the first hour should be asked to wait and restart Outlook before the ticket is escalated.

Distribution group membership changes are requested under `Email > Distribution Group > Amend`
and are actioned by Messaging within one business day.

---

## Mail on mobile devices

Only the Outlook mobile app is supported. The built-in mail apps on iOS and Android are blocked
by conditional access and will fail with an error that appears to be a password problem but is
not.

A user setting up mail on a new phone must have the Outlook app installed, be signed in with
their work account, and have the device enrolled in Intune. Enrolment is a prerequisite, not an
optional step, and mail will not deliver until it completes.

---

## Related documents

SOP-IAM-007 covers passwords, lockout and multi-factor authentication.
SOP-NET-014 covers remote access and VPN.
SOP-SVC-001 covers priority classification and escalation.
