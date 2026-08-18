# Service Desk Catalogue, Priority and Escalation

**Document ID:** SOP-SVC-001
**Owner:** IT Service Management
**Applies to:** All incidents and service requests raised with the IT service desk
**Review cycle:** Quarterly

---

## Incident or service request

Every record is one or the other, and the distinction sets the workflow.

An **incident** is something that was working and is now broken, or a service that is degraded
below its normal level. Incidents follow the priority matrix below and are measured against
restoration targets.

A **service request** is a request for something new or for a change to an entitlement — new
access, new equipment, a quota increase, a software installation. Service requests follow an
approval workflow and are measured against fulfilment targets, not restoration targets.

A user who cannot access a system they have never had access to is raising a service request,
not an incident, however urgently they describe it. Misclassifying these is the most common
source of breached targets, because a request routed as an incident bypasses the approval it
actually requires.

---

## Priority matrix

Priority is derived from impact and urgency together. It is not set by the caller's assertion
of importance.

**Impact** is how much of the bank is affected. *High* means an entire branch, a whole
department, or a customer-facing service. *Medium* means a workgroup or several users.
*Low* means one user.

**Urgency** is how time-critical restoration is. *High* means work has stopped completely and
there is no workaround. *Medium* means work is degraded but continuing. *Low* means there is a
workaround and the user can proceed.

| | Urgency High | Urgency Medium | Urgency Low |
| --- | --- | --- | --- |
| **Impact High** | P1 | P2 | P3 |
| **Impact Medium** | P2 | P3 | P3 |
| **Impact Low** | P3 | P3 | P4 |

### Response and restoration targets

| Priority | Response | Restoration target | Update frequency |
| --- | --- | --- | --- |
| **P1** | 15 minutes | 4 hours | Every 30 minutes |
| **P2** | 30 minutes | 8 hours | Every 2 hours |
| **P3** | 4 business hours | 3 business days | Daily |
| **P4** | 1 business day | 5 business days | On change |

Service request fulfilment targets are five business days for standard requests, and ten
business days where hardware procurement or a change record is involved. The approval stage is
included in that target, so a request waiting on a manager's approval is still consuming its
clock.

---

## Automatic P1 conditions

The following are P1 regardless of how many users have called, and are raised without waiting
for the pattern to be confirmed.

Core banking unavailable at any branch. A complete site outage at any branch during business
hours. Any suspected security incident, including a suspected compromised account or a
confirmed phishing click. Failure of a customer-facing channel such as ATM, internet banking or
the mobile application. Loss of a cheque printer at a branch during business hours.

A P1 requires immediate notification of the IT duty manager and the affected business owner,
before diagnosis begins rather than after it.

---

## Major incident threshold

Three or more incidents reporting the same symptom within thirty minutes must be assessed as a
potential major incident rather than handled individually.

The service desk raises a single parent incident and links subsequent reports to it. Callers
are told an incident is already open and given the reference, which prevents the queue filling
with duplicates during the exact period when analyst time is scarcest.

Do not close the parent incident until the underlying cause is resolved, even where individual
users report they are working again.

---

## Category structure

Tickets are categorised on a three-level path. The correct path determines routing, so it is
set at intake rather than corrected later.

**Network** — Remote Access, Branch, Wi-Fi, Certificates, Site Outage
**Identity** — Password Reset, Account Unlock, MFA, Entitlement Request, Exception Request
**Email** — Mailbox, Shared Mailbox, Distribution Group, Quarantine
**Endpoint** — Hardware, Printing, Branch Devices, Consumables, Posture
**Applications** — Core Banking, DMS, Office, Line of Business
**Virtual Desktop** — Session, Profile, Capacity, Peripherals
**Security** — Suspicious Activity, Email, Access Review, Incident

Every ticket must carry a category path, the affected user, the location, and the device asset
tag where a device is involved. A ticket missing the asset tag cannot be progressed by
second line and will be returned.

---

## Escalation path

First line holds an incident for the duration of its response target. If it cannot be resolved
within that window it escalates to second line with the diagnostic steps already attempted
recorded in the ticket.

Second line escalates to third line or to the relevant infrastructure team where a change is
required. Any change to production requires a change record and, for estate-wide changes,
approval from the change advisory board.

A P1 escalates to the IT duty manager immediately on being raised, in parallel with technical
diagnosis rather than after it.

A user who wishes to escalate a ticket that is within its target should be told the target and
when it expires. A ticket that has breached its target is escalated to the service desk team
lead, who owns communication with the user from that point.

---

## Information required at intake

Every ticket needs the following before it leaves first line. Collecting it at intake is what
removes the back-and-forth that dominates resolution time.

The user's name, employee number and current location. What they were trying to do, and what
happened instead, in their own words. The exact error message or code, captured rather than
paraphrased. When it started, and whether it has ever worked. Whether anyone else is affected.
The device asset tag. What has already been tried.

"It doesn't work" is not sufficient to route a ticket, and a ticket raised in those terms will
return to the user for clarification, costing a full day of elapsed time.

---

## Related documents

SOP-NET-014 covers remote access and VPN.
SOP-IAM-007 covers passwords, lockout and multi-factor authentication.
SOP-EML-032 covers email and mailbox support.
SOP-EPT-045 covers printing and branch peripherals.
SOP-NET-018 covers network, Wi-Fi and virtual desktop connectivity.
