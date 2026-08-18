# Passwords, Account Lockout and Multi-Factor Authentication

**Document ID:** SOP-IAM-007
**Owner:** Identity and Access Management, IT Security
**Applies to:** All Active Directory and Microsoft Entra ID accounts
**Review cycle:** Half-yearly

---

## Password policy

The following rules are enforced by domain policy and cannot be waived at the service desk.

Passwords must be at least fourteen characters. They must contain characters from at least
three of these four groups: uppercase letters, lowercase letters, numerals, and symbols.

The previous twenty-four passwords cannot be reused. A password must be at least one day old
before it can be changed again, which prevents cycling back to a previous password.

Passwords expire every ninety days. Users receive notifications at fourteen, seven, three and
one day before expiry. Privileged and administrative accounts expire every forty-five days.

An account locks after five failed attempts within a fifteen minute window. The lockout
releases automatically after thirty minutes, or can be released immediately by the service
desk once the caller's identity is verified.

Passwords must not contain the user's name, employee number, or the word "unity" in any
casing. These are rejected at the point of change rather than at the next login.

---

## Guided resolution — the user cannot sign in

### Step 1 — Establish which system is refusing them

"I can't log in" means different things depending on where it happens, and the fix differs.
Ask the user precisely where they see the failure.

If the failure is at the **Windows sign-in screen on the device**, this is Active Directory
and is covered below. If the failure is at a **Microsoft 365 or browser sign-in page**, this
is Entra ID and usually involves multi-factor authentication. If the failure is inside **core
banking or another application after** they have already reached the desktop, this is an
application entitlement issue and is out of scope for this document.

### Step 2 — Determine whether the account is locked or the password has expired

These present differently and are frequently confused.

A **locked account** reports "The referenced account is currently locked out and may not be
logged on to." The user has typed a wrong password five times, often because a phone or
tablet is retrying a saved mailbox password in the background.

An **expired password** reports "Your password has expired and must be changed." This is not
a fault. The user changes it at the prompt if they are on the corporate network. If they are
remote and cannot reach a domain controller, they must connect to VPN first — which they
cannot do with an expired password. In that case the service desk resets the password
centrally and the user signs in with the new one.

### Step 3 — Verify identity before any reset

No password is reset and no account is unlocked until the caller's identity is verified.
This is a mandatory control under SEC-POL-011 and applies without exception, including to
senior staff and to callers claiming urgency.

Verification requires the employee number, plus one of: a callback to the number registered
in the HR directory, confirmation from the user's line manager, or an in-person check at a
branch. A caller who cannot be verified is refused and told why.

Identity verification must be recorded in the ticket, naming the method used.

### Step 4 — Perform the reset or unlock

Once verified, unlock the account or issue a temporary password. A temporary password must be
set to require change at next logon, and must be communicated by a channel separate from the
one used to verify identity.

Never send a password by email to the address associated with the account being reset.

Confirm with the user that they have signed in successfully before closing the ticket. A
reset ticket closed without confirmation is the single most common cause of a same-day reopen.

---

## Multi-factor authentication

MFA is required for all access to Microsoft 365 and any externally reachable service. It is
not optional and is not disabled on request.

### Common Entra ID error codes

**AADSTS50126** — the username or password is wrong. Treat as a credential issue, not an MFA
issue.

**AADSTS50053** — the account is locked due to repeated failed attempts, or has been flagged
for suspicious sign-in activity. If the user did not cause the failures, this may indicate a
password spray attempt. Raise it to IT Security under
`Security > Suspicious Activity > Account` rather than simply unlocking it.

**AADSTS50076** — MFA is required but has not been completed. Usually a user dismissing the
approval prompt, or a phone with notifications disabled.

**AADSTS50074** — the user did not respond to the MFA challenge in time. Ask them to retry and
approve within sixty seconds.

**AADSTS53003** — access blocked by conditional access policy. This is deliberate. Common
causes are sign-in from an unmanaged device or from a country outside the approved list. Do
not attempt to work around it; raise to IT Security if the block appears incorrect.

### New phone, or lost access to the authenticator

A user who has replaced their phone cannot self-register a new authenticator, because
registration itself requires MFA.

Verify identity as in Step 3 above, then issue a temporary access pass valid for one hour.
The user signs in with the pass and registers the Microsoft Authenticator app on the new
device within that window.

A user who has lost their phone entirely must additionally have the old device's registration
removed. Raise this under `Identity > MFA > Device Reregistration` and mark it P2 — the user
cannot work at all until it is resolved.

---

## What the service desk cannot do

The service desk cannot disable MFA for a user, extend a password expiry, exempt an account
from the lockout policy, or reset a privileged administrative account. Privileged account
resets are handled by IT Security under a separate procedure with dual authorisation.

Requests for any of the above are logged and referred, not refused silently. Record the
request under `Identity > Exception Request` so the pattern is visible.

---

## Related documents

SOP-NET-014 covers remote access and VPN.
SOP-EML-032 covers mailbox and Outlook issues, including saved-password lockout loops.
SOP-SVC-001 covers priority classification and escalation.
