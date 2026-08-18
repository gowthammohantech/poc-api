# Network, Wi-Fi and Virtual Desktop Connectivity

**Document ID:** SOP-NET-018
**Owner:** Network Operations, IT Infrastructure
**Applies to:** Branch and head office networks, corporate Wi-Fi, and virtual desktop sessions
**Review cycle:** Half-yearly

---

## Scope

This procedure covers wired and wireless connectivity on bank premises, and access to virtual
desktop sessions from branch and head office locations. Remote access from outside a bank
premises is covered separately by SOP-NET-014.

---

## Corporate Wi-Fi

Two wireless networks are broadcast at bank locations.

`UNITY-CORP` is the corporate network. It is available only to bank-issued devices and
authenticates using the device certificate — there is no password to enter, and a user being
asked for a Wi-Fi password on this network indicates a certificate problem, not a forgotten
credential.

`UNITY-GUEST` is an internet-only network for visitors. It does not reach any internal system.
Bank devices must not be connected to it, and a user who has connected to guest Wi-Fi will find
that no internal application works while they remain on it. This is the single most common
cause of "everything is down" reports from a branch where nothing is actually down.

### Guided resolution — a device will not join UNITY-CORP

First confirm which network the device is actually on. A device that has silently fallen back
to `UNITY-GUEST` will have working internet and no internal access, which users describe as
the applications being broken.

If the device is prompting for a password, the machine certificate is missing or expired. The
device must connect by wired ethernet at a bank site so the certificate can renew, after which
wireless will authenticate automatically. If it does not renew within twenty minutes on the
wired network, escalate under `Network > Certificates > Machine Certificate`.

If the device sees no wireless networks at all, check whether wireless has been disabled in
Windows or by a physical switch on the laptop, then check whether other devices at the same
location can see the network. Where no device at a location can see `UNITY-CORP`, the access
point has failed and the ticket is a branch-wide **P2**.

---

## Wired branch network

A workstation with no network connection shows a red cross on the network icon and reports
"no internet".

Confirm the cable is seated at both the workstation and the wall port, and that the link light
is on. If the link light is dark at both ends, the port is not live and Network Operations must
check the switch.

An address beginning `169.254` means the device did not receive an address from the network.
Restart the device once; if the address persists, escalate under `Network > Branch > DHCP`.

A workstation that connects but cannot reach core banking while other workstations at the same
branch can is a device-level problem, not a network one. Check that the device has not been
quarantined by the posture check after missing patches — this presents as a network fault but
is a compliance control.

---

## Branch-wide outage

When multiple users at one branch report connectivity loss within a short window, do not raise
individual tickets.

Confirm the scope by asking whether the branch's core banking terminals, telephones and printers
are all affected. A total loss across every service indicates a circuit failure; a partial loss
affecting only some services indicates something narrower.

Raise a single incident under `Network > Branch > Site Outage` at **P1** where the branch cannot
serve customers, and attach every subsequent caller from that branch to the same incident rather
than opening new ones. See SOP-SVC-001 for the major incident threshold and the notification
path.

Branch outages must be notified to the branch operations lead and to the network duty manager
immediately on being raised, not after diagnosis.

---

## Virtual desktop sessions

Virtual desktops run on the bank's virtualisation estate and are accessed from branch terminals,
thin clients and bank laptops.

### The session will not start

Confirm the user is signing in with their network account and not a local account on the
terminal.

A session that reports "no resources available" means the desktop pool is at capacity. This is
a capacity condition rather than a user fault; raise under `Virtual Desktop > Capacity` and
inform the user their session will be available shortly. Do not repeatedly retry, as each
attempt holds a slot briefly and makes the queue worse.

A session that starts and immediately disconnects usually indicates a corrupt user profile.
Raise under `Virtual Desktop > Profile` so the profile can be reset. Warn the user that
desktop-level customisation will be lost, though documents in redirected folders are retained.

### The session is slow

Establish whether the slowness is inside the session or in reaching it. Ask whether typing is
delayed, or whether only one particular application is slow.

Delayed typing and lagging mouse movement across the whole session point to the network path or
the endpoint, particularly on a wireless connection. Ask the user to connect by cable if
possible.

One slow application inside an otherwise responsive session is an application fault and should
be raised against that application, not against the virtual desktop.

### Peripherals in a session

Printers and card readers are redirected from the endpoint the user is sitting at. A user
connecting from a different desk will see that desk's devices, not their usual ones. This is
expected behaviour.

USB storage is not redirected into sessions under any circumstances, in line with endpoint
policy.

---

## Related documents

SOP-NET-014 covers remote access and VPN.
SOP-EPT-045 covers printing and branch peripherals.
SOP-SVC-001 covers priority classification and escalation.
