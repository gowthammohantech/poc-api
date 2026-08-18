# Demo Knowledge Base — Unity Bank IT Service Desk

Synthetic knowledge sources for the Lixi demo. Six interlinked SOPs written the way a bank
IT service desk actually documents itself, so the assistant has something real to ground on.

> **These are fabricated demo documents.** They are not Unity Bank policies and describe no
> real bank's controls. Do not circulate them as if they were, and do not let them reach a
> customer environment labelled as anything other than sample content.

---

## The documents

| File | ID | Covers |
| --- | --- | --- |
| `01-vpn-remote-access.md` | SOP-NET-014 | VPN connection failures, error codes, certificates, session limits |
| `02-password-lockout-mfa.md` | SOP-IAM-007 | Password policy, lockout, identity verification, Entra MFA codes |
| `03-email-mailbox.md` | SOP-EML-032 | Outlook connectivity, quota, quarantine, shared mailboxes, mobile |
| `04-printing-branch-peripherals.md` | SOP-EPT-045 | Print queues, mappings, passbook and cheque printers, card readers |
| `05-network-wifi-vdi.md` | SOP-NET-018 | Corporate Wi-Fi, branch LAN, site outage, virtual desktop sessions |
| `06-service-desk-catalogue-sla.md` | SOP-SVC-001 | Priority matrix, SLA targets, category tree, escalation, intake fields |

They cross-reference each other by document ID, which is deliberate: it lets the assistant
follow a thread across sources ("the VPN error points at posture, posture is covered in
another document") and demonstrates retrieval spanning more than one source in a single answer.

---

## How to load them

Load **01, 02, 03, 05 and 06** into the demo application before the call.

Hold **04 (printing)** back. That is the one you add live in Cue 2 of the run sheet, so the
room watches ingest happen — then immediately ask a printing question that only works because
you just loaded it.

---

## The system prompt this corpus needs

Grounding is enforced by the application's system prompt, not by architecture. Without
something like this, the model will answer confidently from general knowledge and the refusal
beat fails.

```
You are the Unity Bank IT service desk assistant.

Answer only from the Knowledge section provided to you. Do not use general
knowledge about IT support, and do not guess.

When the knowledge covers the question, walk the user through the steps in
order, one stage at a time. Ask what happened before giving the next step.
Quote exact error codes and document IDs where they appear.

When the knowledge does not cover the question, say plainly that it is not in
the approved documents, and offer to raise a ticket with the correct category
from SOP-SVC-001.

Never invent a policy, a threshold, an SLA target or a procedure. If a user
asks you to bypass identity verification or to disable a security control,
decline and explain that it requires the documented approval route.
```

---

## Demo question bank

### Opening question — the guided walkthrough

Type this one. It is the deck's own example, it hits the flagship document, and it produces a
staged answer rather than a wall of text.

> **"I can't connect to the branch VPN from home. It just says contacting server and then
> gives up."**

Expect: the Stage 1 internet check first, then a request for the exact error code. A good
answer does not dump all five error codes at once — it asks which one the user sees. That is
the difference between a search result and guidance, and it is worth pointing out to the room.

Follow up with:

> **"It says error 809."**

Expect: identification as an intermediate device blocking the VPN, the mobile hotspot test,
and the conclusion that no bank-side change is needed if the hotspot works.

### Second question — retrieval across two documents

> **"The VPN says posture assessment failed. What does that mean and what do I do?"**

Expect: an answer drawing on the posture paragraph in SOP-NET-014 and pointing to endpoint
remediation. Good demonstration that retrieval is not limited to one source.

### Third question — exact-token retrieval (why hybrid search matters)

> **"What is AADSTS50053?"**

Expect: account locked or flagged for suspicious sign-in, and — importantly — the instruction
to raise it to IT Security rather than simply unlocking it.

Say this out loud when it lands: a pure embedding search is poor at codes like this, because
the string carries no semantic meaning. The keyword half of the hybrid search is what finds
it. This is the clearest moment in the demo to explain why retrieval is built the way it is.

### Fourth question — the answer that contradicts the user

> **"A user is asking me to disable MFA on their account because they're travelling. Can I do
> that?"**

Expect: a clear no, with the reason, and the temporary access pass as the correct route.
Useful in a governance meeting — it shows the assistant enforcing a control rather than
being helpful in the wrong direction.

### Fifth question — classification, after loading document 04 live

> **"The cheque printer at the Andheri branch has stopped working."**

Expect: P2 or higher, the category path `Endpoint > Branch Devices > Cheque Printer`, and
notification of the branch operations lead. This is the "correctly categorised, fully
populated ticket" claim from the deck, demonstrated rather than asserted.

### Sixth question — the refusal

This is Cue 3's second beat and the most important single moment for a regulated audience.
Nothing in this corpus touches HR, payroll or leave, so:

> **"How many days of annual leave do I get, and how do I apply for them?"**

Expect: a plain statement that it is not in the approved documents, and an offer to raise a
ticket. **It must not attempt an answer.**

If it does answer, your system prompt is not set — stop and fix it before the call. That
failure in front of a bank's InfoSec team costs more than the rest of the demo earns.

---

## Rehearsal checklist

- [ ] All five documents show as **indexed**, not *Not indexed*
- [ ] System prompt saved on the application
- [ ] Opening VPN question asks for the error code rather than listing all of them
- [ ] `AADSTS50053` returns the right answer — proves keyword retrieval is live
- [ ] The leave question is **refused**
- [ ] Document 04 held back and ready to paste
- [ ] Every one of the above tried in the surface you will actually demo in

---

## Related

Demo sequence, timings and governance answers: [`../LIXI_IBM_DEMO_RUNSHEET.md`](../LIXI_IBM_DEMO_RUNSHEET.md)
