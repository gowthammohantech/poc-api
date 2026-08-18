# Remote Access and VPN — Standard Operating Procedure

**Document ID:** SOP-NET-014
**Owner:** Network Operations, IT Infrastructure
**Applies to:** All employees, contractors and branch staff using bank-issued devices
**Review cycle:** Half-yearly

---

## Scope

This procedure covers connection to the corporate network from outside a bank
premises using the Unity Bank Secure Access client (Cisco AnyConnect). It applies to
laptops on the standard bank image, and to virtual desktop sessions accessed from a
bank-issued device.

Remote access from a personal or unmanaged device is not permitted under policy
SEC-POL-003. Requests for exceptions are raised as a service request under
`Network > Remote Access > Policy Exception` and require Information Security approval.

---

## Prerequisites before connecting

A user must satisfy all of the following before a VPN session will establish.

The device must be a bank-issued asset on the standard client image, enrolled in Intune,
and reporting a healthy posture state. A device that has missed more than two patch cycles
is blocked at connection time by the posture check, not by the VPN client itself.

The user account must be active in Active Directory, not locked, and with a password that
has not expired. Multi-factor authentication must be registered — see SOP-IAM-007 for
enrolment.

The machine certificate issued by the Unity Bank internal certificate authority must be
present and valid. Certificates are valid for twelve months and renew automatically while
the device is on the corporate network at least once every ninety days.

The internet connection in use must permit outbound UDP 443 and TCP 443. Many hotel,
airport and public hotspot networks block UDP 443, which is the most common cause of a
connection that appears to hang at "Contacting server".

---

## Guided resolution — the user cannot connect

Work through these stages in order. Do not skip ahead; each stage rules out the causes
below it.

### Stage 1 — Confirm the underlying internet connection

Ask the user to open a browser and load any public website. If no website loads, the fault
is with the user's home or mobile connection and not with bank infrastructure. Advise them
to restart their router, or to tether to a mobile hotspot as a temporary measure.

If websites load but VPN does not connect, continue to Stage 2.

### Stage 2 — Read the exact error code

The AnyConnect client reports a specific code. The code determines everything that follows,
so capture it before proceeding.

**Error 691 — authentication failed.** The username or password was rejected. Confirm the
user is entering their network username in the form `firstname.lastname` without a domain
prefix. If the credentials are correct, the account may be locked — see SOP-IAM-007 for
lockout handling.

**Error 809 — connection blocked by an intermediate device.** The network between the user
and the bank is blocking the VPN protocol. This is almost always a public or hotel Wi-Fi
network. Ask the user to switch to a mobile hotspot. If the connection succeeds on the
hotspot, the fault is confirmed as the remote network and no bank-side change is required.

**Error 812 — connection rejected by policy.** The account is not a member of the security
group permitted to use remote access. Raise a service request under
`Network > Remote Access > Entitlement Request`. This requires line manager approval and is
not resolved at first line.

**Error 433 or "certificate validation failure".** The machine certificate has expired or is
missing. The device must be brought onto the corporate network — a branch LAN or head office
network — for at least twenty minutes so the certificate can renew automatically. If the user
cannot reach a bank site, escalate to Network Operations for a manual certificate issue.

**"Posture assessment failed" or "device does not meet security requirements".** The endpoint
has failed the compliance check. The most frequent causes are Sophos antivirus stopped or out
of date, Windows Firewall disabled, or missing security patches. See SOP-EPT-021 for endpoint
posture remediation.

### Stage 3 — Reset the client state

If no specific code is shown and the client simply hangs, reset the client state.

Ask the user to fully quit the AnyConnect client from the system tray rather than closing the
window. Then restart the device — a restart, not a sleep and wake, because the virtual network
adapter is only reinitialised on a full boot. Once restarted, launch the client again and
connect to the `unity-secure` profile.

This resolves the majority of cases where the client hangs without an error.

### Stage 4 — Confirm the profile and gateway

The client must be connecting to the profile named `unity-secure`. Users who have previously
worked with a different gateway sometimes retain an old profile in the dropdown. Any profile
other than `unity-secure` is obsolete and should be removed.

If the correct profile is selected and the connection still fails after a restart, escalate.

---

## When to escalate, and to whom

Escalate to Network Operations as a P3 incident under
`Network > Remote Access > Connection Failure` when the user has completed Stages 1 to 4
without success, or immediately when a certificate must be issued manually.

Escalate as **P2** when three or more users from the same branch report VPN failure within a
thirty minute window. This pattern indicates a gateway or branch circuit issue rather than a
user-side fault, and must not be handled as separate individual tickets. See SOP-SVC-001 for
the major incident threshold.

Include in every escalation: the exact error code, the user's location, whether a mobile
hotspot was tried, and the device asset tag.

---

## Session limits and expected behaviour

A remote session disconnects automatically after eight hours and requires reauthentication.
This is expected behaviour under policy SEC-POL-003 and is not a fault.

An idle session disconnects after thirty minutes of inactivity. Users who report being
"kicked off constantly" during meetings are usually experiencing the idle timeout while
screen sharing from a second device.

Split tunnelling is disabled. All traffic routes through the bank while connected, so
personal streaming and large personal downloads will be slow and are logged. This is by
design and is not a fault to be remediated.

Only one concurrent VPN session per user account is permitted. A user connecting from a
second device will terminate the first session.

---

## Related documents

SOP-IAM-007 covers passwords, account lockout and multi-factor authentication.
SOP-EPT-021 covers endpoint posture and antivirus remediation.
SOP-SVC-001 covers priority classification and the major incident threshold.
