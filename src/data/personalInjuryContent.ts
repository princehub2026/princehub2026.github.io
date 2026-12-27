// Personal injury page content. Same rules as practiceContent.ts: informational voice,
// no outcome promises, no dollar results, no claim of an injury-case track record.
// Law checked against primary sources 2026-12-27 — see claude/yakubu-law-fact-check-scoping.md.

import type { PracticeContent } from "./practiceContent";

export const personalInjuryContent: PracticeContent = {
  sections: [
    {
      heading: "What to do after a crash or a fall",
      paragraphs: [
        "The evidence in an injury case can start to disappear the same day. Cars get repaired, spills get mopped up, and store video gets recorded over. A few steps early on can protect both your health and your claim.",
      ],
      list: [
        "Get medical care, and tell the doctor everything that hurts. Some injuries take days to show up, and the medical record is how they get tied to what happened.",
        "Report it. Call the police after a crash. After a fall, tell the manager or owner and ask for a copy of the incident report.",
        "When it is safe to do so, take photos of the vehicles, the roadway, the hazard and your injuries.",
        "Get names and phone numbers for witnesses, and the other driver's insurance information.",
        "Notify your own insurance company, but talk to a lawyer before giving a recorded statement to the other side's insurer or signing a release.",
      ],
    },
    {
      heading: "Car, motorcycle, truck and bus crashes",
      paragraphs: [
        "Car crashes often turn on two questions: who was at fault, and what insurance applies. Your own policy matters more than most people expect. Pennsylvania auto policies carry at least $5,000 in medical benefits, and if the other driver has no insurance or too little, uninsured or underinsured motorist coverage may be available.",
        "Motorcycle claims follow different insurance rules than car claims. The medical benefits built into car policies generally don't cover someone riding a motorcycle, so it is worth finding out early what coverage you have.",
        "Truck cases can involve the driver, the trucking company, and others responsible for the truck or its load. Trucking companies only have to keep some driver records for a limited time, so a written demand to preserve them should go out early.",
        "Bus cases depend on who runs the bus. Claims against SEPTA or another public agency come with a short notice deadline and limits on damages that don't apply to a private bus company.",
      ],
    },
    {
      heading: "Falls and unsafe property",
      paragraphs: [
        "Stores and others who control property generally have to take reasonable care to keep it safe for the people they invite in. A fall alone does not prove a case. The question is usually whether they created the hazard, or knew or should have known about it and failed to fix it or warn people.",
        "Falls on snow and ice have their own rules in Pennsylvania. Whether there is a claim can depend on the weather, how long the condition was there, and what caused it. Photos taken that day can help.",
      ],
    },
    {
      heading: "If your injury isn't listed here",
      paragraphs: [
        "Call anyway. Bicycle and pedestrian accidents, dog bites and other injuries caused by someone else's carelessness raise many of the same questions. The consultation is free, and it is the quickest way to find out whether there is something to pursue.",
      ],
    },
    {
      heading: "Pennsylvania rules that can decide a claim",
      paragraphs: [
        "<strong>Two years to file.</strong> Most Pennsylvania injury lawsuits must be filed within two years of the injury. The clock generally does not run on a child's own claim until the child turns 18. A parent's own claim, and deadlines such as government notice, may not wait.",
        "<strong>Six months to give notice to the government.</strong> A claim against a Pennsylvania public agency, such as SEPTA, a city or a school district, generally requires a signed written notice within six months of the injury. The exceptions are limited.",
        "<strong>Shared fault.</strong> You can still recover if you were partly to blame, as long as your share of the fault is not greater than that of the people you are suing. Your recovery is reduced by your percentage.",
        "<strong>Limited tort or full tort.</strong> If your auto policy says limited tort, you can still seek medical bills and other out-of-pocket losses that insurance benefits don't cover, but generally not pain and suffering unless the injury is serious. There are exceptions, including some crashes caused by a drunk driver. Limited tort is not a reason to assume you have no case.",
      ],
    },
    {
      heading: "When a crash also leads to charges",
      paragraphs: [
        "Some crashes end up in two courtrooms: a criminal or traffic case, and an injury claim. What happens in one can affect the other.",
        "If the other driver was arrested for DUI, how that case ends can determine whether a limited tort driver may seek pain and suffering. If you are the one facing charges, a conviction or something you said to police may matter in the injury case. Talk to a lawyer about both before you give a detailed statement to anyone, including an insurance company, or enter a plea.",
      ],
    },
    {
      heading: "A courtroom background",
      paragraphs: [
        "My courtroom background is in criminal defense, including five years as a public defender. That work is built on reading every record, finding what a report left out, questioning witnesses, and preparing each case as if a jury will hear it. An injury claim calls for the same habits: get the evidence early, test the other side's version, and be ready for court if a fair settlement isn't offered.",
      ],
    },
  ],
  faq: [
    {
      q: "How much does it cost to hire you for an injury case?",
      a: "Personal injury cases are handled on a contingency fee, which means the fee is a percentage of what is recovered. If there is no recovery, you owe no attorney's fee and you do not repay the case costs the firm advanced. The percentage, and how costs are handled if there is a recovery, are set out in a written agreement before work begins. The consultation is free.",
    },
    {
      q: "How long do I have to file an injury claim in Pennsylvania?",
      a: "Usually two years from the date of the injury. If a government agency may be responsible, a written notice is generally due within six months. Other exceptions can shorten or extend the time, so it is worth checking your dates early.",
    },
    {
      q: "Do I have a case if I chose limited tort?",
      a: "Possibly. Limited tort still lets you seek medical bills and other out-of-pocket losses that insurance benefits don't cover. You may also be able to seek pain and suffering if the injury is serious or an exception applies.",
    },
    {
      q: "What if the accident was partly my fault?",
      a: "You can still recover in Pennsylvania as long as your share of the fault is not greater than the share of the people you are suing. The amount is reduced by your percentage. If you are found 20 percent at fault, for example, your damages are reduced by 20 percent.",
    },
    {
      q: "Should I talk to the other driver's insurance company?",
      a: "You generally don't have to give the other driver's insurer a recorded statement, and it is wise to speak with a lawyer first. The adjuster works for the insurance company. Your own insurer is different: your policy likely requires you to report the crash and cooperate. If you are also facing charges, get legal advice before you give details.",
    },
    {
      q: "The insurance company already made me an offer. Should I take it?",
      a: "Be careful with an early offer. Accepting usually means signing a release that ends the claim, even if you later need more treatment. Have a lawyer look at the offer and the release before you sign.",
    },
    {
      q: "What if I was hurt on a SEPTA bus or on public property?",
      a: "These claims have special rules. A signed written notice is generally due within six months, only certain kinds of claims are allowed, and the law limits the damages. Call as soon as you can so the deadline isn't missed.",
    },
    {
      q: "I was hurt in a crash, but I also got a ticket. Can I still bring a claim?",
      a: "Often, yes. A ticket does not automatically end an injury claim. The two can overlap, so talk to a lawyer about both before you respond to the ticket, and don't miss the response date.",
    },
  ],
};
