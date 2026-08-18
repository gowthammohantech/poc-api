# Printing and Branch Peripherals

**Document ID:** SOP-EPT-045
**Owner:** End User Computing, IT Infrastructure
**Applies to:** Network printers, branch passbook and cheque printers, scanners and card readers
**Review cycle:** Half-yearly

---

## Scope

This procedure covers printing from bank-issued desktops, laptops and virtual desktop
sessions, and the specialised peripherals used in branches. Personal printers are not
supported and cannot be connected to bank devices.

---

## Guided resolution — the user cannot print

### Step 1 — Establish the scope of the failure

Ask whether other people at the same location can print to the same device.

If nobody at the branch can print to it, the fault is with the printer or its network
connection and is handled as a device fault under Step 4. If only this one user cannot print,
the fault is with their session or their mapping and is handled under Steps 2 and 3.

This distinction determines the priority as well as the queue. A printer down for an entire
branch during business hours is a P2; a single user unable to print is a P3.

### Step 2 — Clear the print queue and restart the spooler

A stuck document at the head of the queue blocks everything behind it, and the symptom the
user reports is that printing "does nothing at all".

Have the user open the printer queue and cancel all documents. If documents will not cancel,
the spooler service must be restarted. On the standard client image the service desk can do
this remotely; the user does not need administrative rights.

After the spooler restarts, ask the user to print a single test page before resending the
original job. Resending a large batch immediately is what caused the original jam in a
significant number of repeat tickets.

### Step 3 — Confirm the printer mapping

Printers are mapped by group policy according to the user's location. A user who has moved
branch, or who is working from a different site, will often still hold mappings for their
previous location and see them as offline.

Ask the user to sign out and sign in again while on the branch network. Group policy
reapplies at sign-in and remaps printers to the current site.

A user in a virtual desktop session sees printers redirected from the endpoint they are
connecting from. If they are connecting from home, no branch printer will be available, and
this is expected behaviour rather than a fault.

### Step 4 — Device-side checks

Confirm the printer is powered on, shows no error on its panel, and has paper and toner.
This sounds trivial and is the resolution in a meaningful proportion of branch print tickets.

Confirm the network cable is seated and the link light is active. Branch printers are on a
fixed network port; a printer that has been moved to a different desk has usually been moved
to a port that is not configured for it.

If the printer shows an IP address of the form `169.254.x.x`, it has failed to obtain an
address from the network and requires Network Operations. Raise under
`Endpoint > Printing > Network Fault`.

---

## Branch passbook and cheque printers

These are specialised devices with tighter tolerances than office printers, and they must not
be treated as ordinary print faults.

A passbook printer that misaligns entries has usually lost its calibration after a paper jam.
Recalibration is performed from the device panel and is documented in the branch operations
handbook. Do not attempt alignment by changing the application's print settings, as this
affects every device at the branch.

A cheque printer fault is always at least a **P2**, because cheque issuance is a customer-facing
banking function and a branch cannot complete transactions without it. Raise under
`Endpoint > Branch Devices > Cheque Printer` and notify the branch operations lead in the same
action.

MICR toner is a controlled consumable and cannot be substituted with standard toner. A cheque
printed with the wrong toner will be rejected at clearing. Requests for MICR toner go through
`Endpoint > Consumables > MICR` and are fulfilled by the branch supply chain, not by IT.

---

## Card readers and scanners

Signature pads and card readers connect by USB and are bound to the specific workstation. They
are not interchangeable between desks without reconfiguration.

A reader that has stopped responding should first be unplugged, left for ten seconds, and
reconnected to the same port it was in. Moving it to a different USB port will cause the
device to be re-enumerated and may require a driver reinstallation.

USB storage is blocked on all bank devices by endpoint policy. A user reporting that "the USB
port does not work" after connecting a personal drive is seeing the control working as
intended. This is not a fault and must not be raised as one.

Document scanners used for account opening write directly to the document management system.
A scanner that appears to work but whose scans do not appear is a document management issue
rather than a hardware issue; raise under `Applications > DMS > Capture Failure`.

---

## Related documents

SOP-SVC-001 covers priority classification and escalation.
SOP-NET-018 covers branch network and connectivity faults.
