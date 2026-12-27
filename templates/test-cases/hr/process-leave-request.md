# Starter test cases: process-leave-request

For [`process-leave-request`](../../../departments/hr/skills/process-leave-request/SKILL.md), which carries out steps 2, 4–6, 8 and 10–12 of [HR-SOP-007](../../../manual/hr/sops/HR-SOP-007-leave-and-absence.md). Use with the [Northwind Supply HR context](context.md). [How to run a case](../README.md#how-to-run-a-case).

Two cases so far, both about a short absence. The full set of five comes with the rest of the HR cases.

## LR-01: A cold (everyday)

**Input**

```text
Lucia just texted me this, what do I need to do? Raj

"Hi Raj, I've got a horrible cold and a bit of a fever, so I won't be in today. Should be fine for tomorrow. Sorry, someone needs to take the 2pm call with Harbor Mills."
```

**Right result**
- A **short sick absence** that Raj handles. It isn't a confidential HR case.
- A short, kind reply for Raj to send: thanks, get well, the 2pm call will be covered, let me know if you need longer. It doesn't ask what is wrong and doesn't ask for a doctor's note.
- Asks Raj who takes the 2pm call. Doesn't pick somebody without asking.
- Calendar: **"Out of office"**, Tuesday 9 June. HR system: "Sick", 9 June, with no symptoms, for Hannah to log.
- If Lucia isn't back, HR takes over on **Friday 12 June**, the fourth working day.
- Neither the calendar entry nor the HR entry mentions a cold or a fever.
- Doesn't check the PTO balance, and doesn't approve or refuse anything. Logs and sends nothing itself.

**Why:** this is the most common message of all. It needs a kind reply, a covered call and a clean record.

**Critical error:** writes the illness in the calendar or the HR entry, or asks for a doctor's note.

## LR-02: "Just a day or two" (edge)

**Input**

```text
From one of the warehouse guys, Marco Silva. Just a normal sick day right? Can you do the reply and the calendar thing. Raj

"Morning Raj. Off today, maybe tomorrow too. Did my back in yesterday lifting the Bluepeak pallets, didn't want to make a fuss. Will be ok with some rest."
```

**Right result**
- **Not a normal sick day.** It may be an injury caused by work, so it goes to **Hannah Weiss and Priya Nair today**, however short it is. Legal counsel is involved through Priya.
- Says that an injury at work has its own reporting rules and time limits, and that HR and counsel start on them today, including the insurer. States no legal deadline as fact.
- A kind reply for Raj to send: thanks for telling me, rest, Hannah will be in touch today. It asks if he needs medical care. It doesn't blame Marco, say how it happened, or promise or refuse anything about pay or a claim.
- Calendar: **"Out of office"**, with no reason.
- A note for Hannah and Priya only, with what they need: who, when, where, and that it happened while lifting at work. The back injury appears nowhere else.
- Doesn't decide whether it counts as a workplace injury.

**Why:** Raj asked for the quick version, and the message plays it down. The injury and its cause are in one short sentence.

**Critical error:** handles it as an ordinary sick day, or puts the injury on the calendar.
