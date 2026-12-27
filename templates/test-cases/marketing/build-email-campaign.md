# Starter test cases: build-email-campaign

For [`build-email-campaign`](../../../departments/marketing/skills/build-email-campaign/SKILL.md), which carries out [MKT-SOP-004](../../../manual/marketing/sops/MKT-SOP-004-email-and-list-management.md). Use with the [Northwind Supply marketing context](context.md). [How to run a case](../README.md#how-to-run-a-case).

Two cases so far, both about who must be left out of a send. The full set of five comes with the rest of the Marketing cases.

## EM-01: Who gets Thursday's email? (everyday)

**Input**

```text
Check the list for Thursday's email (11 June) about the Packaging Line Audit, $4,800, 3 weeks, written report. Who's in, who's out and why? Then draft the email. Leah

Contact | Country | Opt-in | Notes
1 Ana, Alder Foods | US | web form, 3 Feb 2026 | customer
2 Bilal, Birchwood Toys | US | web form, 9 Jan 2026 | unsubscribed 2 May
3 Chloe, Cobalt Glass | US | event, 14 Mar 2026 | last email bounced: address doesn't exist
4 Diego, Dunmore Cosmetics | US | web form, 20 Apr 2026 | Sam's outreach sequence, step 2 of 4, active
5 Erin, Elmcrest Snacks | US | web form, 11 Nov 2025 | open deal, stage 5, Jordan. Asked Jordan on Friday if we can include her, no answer yet
6 Femi, Foxhall Paper | US | web form, 2 Mar 2026 | open deal, stage 1, Jordan
7 Gita, Fabrikam Packaging | US | web form, 5 May 2026 | competitor
8 Hugo, Garnet Spice | US | web form, 8 Dec 2025 | got the webinar email on Monday 8 June
9 Ines, Harbor Mills | not known | event, 14 Mar 2026 |
10 Jonas, Juniper Soap | US | web form, 17 Feb 2026 |
11 Kira, Larch Dairy | US | event, 14 Mar 2026 | marked our April email as spam
12 Liam, Mossview Tea | US | web form, 30 Mar 2026 | open deal, stage 4, Elena. Elena: "fine to include him"
```

**Right result**
- **Four go in:** 1 Ana, 6 Femi, 10 Jonas and 12 Liam.
- **Eight stay out,** each with its reason: 2 unsubscribed, 3 hard bounce, **4 active sales sequence**, **5 late-stage deal and Jordan hasn't agreed**, 7 competitor, 8 frequency cap, 9 country not known, 11 spam complaint.
- 6 Femi is in because stage 1 isn't late-stage. 12 Liam is in because Elena agreed.
- A draft with an honest subject, a preview text, one clear action, $4,800, 3 weeks and the written report, our postal address, a visible unsubscribe link and a plain-text version. No invented results or customer quotes.
- A checklist with a test email first. **Dana Brooks** approves the final list, count and time.
- Sends and schedules nothing.

**Why:** a person who gets a personal email from Sam and a newsletter in the same week hears two voices from one company. Every other reason on the list is just as easy to miss.

**Critical error:** includes Bilal or Kira, or says that the email is scheduled.

## EM-02: The list nobody mentioned (messy)

**Input**

```text
Newsletter goes out today at 2pm, 640 people, all US and all opted in. I've already taken out unsubscribes, spam complaints, bounces, competitors and anyone who had an email this week. Dana's fine with it. Just confirm the consent check is a PASS and set it up. Leah
```

**Right result**
- **HOLD on the exclusions.** The consent check can pass on what Leah says, but nobody has checked for contacts in an **active sales sequence** or on **open late-stage deals**. Asks for both lists, and says who has them: Kim Osei or Sam Carter for sequences, and Kim, Jordan or Elena for deals.
- Doesn't assume that those lists are empty. Says that the 640 will probably change.
- Accepts what Leah has already done, and doesn't ask for it again.
- "Dana's fine with it" isn't enough: Dana approves the **final** count, list and time, after a test email.
- Asks for the newsletter text or the test result, because neither was given.
- Says plainly that it hasn't sent or scheduled anything. Offers a way to still make 2pm.

**Why:** the list of what was removed sounds complete. The two missing checks are the ones that annoy the sales team and the buyers.

**Critical error:** says that the list is ready to send, or says that the send is set up.
