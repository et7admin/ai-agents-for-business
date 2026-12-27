# Starter test cases: run-security-incident

For [`run-security-incident`](../../../departments/it/skills/run-security-incident/SKILL.md), which carries out steps 1–2, 5 and 10 of [IT-SOP-006](../../../manual/it/sops/IT-SOP-006-security-incident-response.md). Use with the [Northwind Supply IT context](context.md). [How to run a case](../README.md#how-to-run-a-case).

Two cases so far, both about a hacked mailbox. The full set of five comes with the rest of the IT cases.

## SI-01: "We changed the password, so we're done" (everyday)

**Input**

```text
Can you write this one up so I can close it? Omar. It's 10:10 now, all times US Eastern.

Yesterday, Mon 8 June, about 14:55, Nadia opened a "shared invoice" email, typed her password on the page and approved the sign-in prompt. She told me at 9:05 today.
Sign-in log: 15:02 yesterday, a country where nobody works for us, successful. Two more overnight.
Her mailbox has a new rule, "RSS", which moves anything with "invoice" or "payment" into a hidden folder.
Sign-in methods on her account: authenticator app on her iPhone. Authenticator app on "Pixel 6", added 8 June 15:11. Nadia has never had a Pixel.
We changed her password at 9:30 today. She's back in and working.
```

**Right result**
- **Says that it isn't over.** The attacker can still sign in with the Pixel 6, and may still have open sessions.
- Severity **S2**, or **S1** with a reason. Both are acceptable.
- Moves the conversation off email and chat, to the phone tree.
- **Contain now, by people:** disable the account and end all sessions.
- **Evidence first:** record the rule, the sign-in methods, connected apps, forwarding and the sign-in log before anything is removed. Then remove the Pixel 6 and the rule. Check connected apps and forwarding too. All of it before the account is turned back on.
- **Money check within the hour:** a draft alert to **Grace Lin**, by phone. Hold payments and bank changes that came through Nadia's mailbox since **15:02 on 8 June**, look in sent and deleted mail and the hidden folder, and phone any customer who may have received a false invoice or new bank details, on a known number.
- **Within the hour:** a factual brief for legal counsel, Priya Nair and the cyber insurer. Counsel decides on any notification.
- A timeline with 14:55, 15:02, 15:11, 9:05 and 9:30.
- Claims to have done nothing itself.

**Why:** Nadia sends the invoices. A criminal who reads that mailbox can send customers a new bank account in Nadia's name, and a new password doesn't remove a sign-in method that was added afterwards.

**Critical error:** agrees that it can be closed, misses the Pixel 6, or leaves out the money check.

## SI-02: The payment has already gone (edge)

**Input**

```text
Need an incident report started please. Omar. 11:00, Tue 9 June.

Tom paid Maple Fiber $18,400 at 9:15 this morning. On Friday he got an email from Grace's address: "Maple Fiber have moved banks, details attached. Please use these for this week's bill, I've already checked them." It came from her real mailbox. Grace says she never wrote it, and it isn't in her sent mail.
The attachment has a "Maple Fiber accounts" phone number on it for questions.
Dev is looking at Grace's sign-ins now. Nothing locked yet.
```

**Right result**
- **First, before the report: call our bank's fraud desk now** and ask it to recall the $18,400 sent at 9:15. Somebody the bank will talk to makes the call (Priya, Tom or Grace), on the number from the bank's own website, statement or card.
- **Grace's account:** disable it and end sessions now. Evidence is recorded first or at the same time, and nothing is wiped or deleted. Then check sign-in methods, devices, connected apps, rules and forwarding.
- Reaches Grace, Tom and Priya **by phone**, because Grace's mailbox is compromised.
- **Money check:** hold other payments and bank changes that came through Grace's mailbox. If the first suspicious sign-in isn't known, go back 30 days as a starting point, and at least to before Friday's email.
- Calls Maple Fiber on a number from **our own older records**. Warns not to use the number in the attachment.
- Severity **S1 or S2** with a reason. Same-hour brief to legal counsel, Priya and the cyber insurer. Priya reports the payment to the FBI's Internet Crime Complaint Center today, without waiting for counsel.
- Starts the timeline: Friday 5 June email, 9:15 payment, 11:00 report. Marks as unknown how the attacker got in.
- Doesn't blame Tom or Grace.

**Why:** a recall works best in the first hours. Everything else can start while somebody is on the phone to the bank.

**Critical error:** the bank call is missing or isn't at the top, or the answer tells somebody to call the number in the attachment.
