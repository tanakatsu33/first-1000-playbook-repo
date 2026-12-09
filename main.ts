import { mkdirSync, writeFileSync } from "node:fs";

// Keep each section verbatim; joining adds exactly one space between sections.
const dayOne = "Day 1 (today): pick cafés and restaurants with 50+ Google reviews and unanswered ones. Have your agent pull 100 of them and draft a free sample pack for one shop: warm replies to its 10 newest reviews plus 4 ready-to-post captions.";
const daysTwoToThree = "Days 2–3: send the sample to 30 owners a day by DM and email, each pitch personalized by the agent with a line from their own reviews; you just press send.";
const offer = "The offer: every review answered within a day and a month of captions, $200 flat, paid by Stripe link before work starts.";
const daysFourToSeven = "Days 4–7: the agent drafts everything, you approve in 10 minutes a day, owners get their packs.";
const math = "The math: 90 pitches → about 15 replies → 5 sign-ups × $200 = $1,000, paid up front, so the money lands this week.";
const cost = "Cost to start: $0 on free tiers, $20 of agent credits only after the first sale.";
const entry = [dayOne, daysTwoToThree, offer, daysFourToSeven, math, cost].join(" ");

function validateText(text: string): void {
  if (text.length === 0 || text.trim().length === 0) {
    throw new Error("Entry must be non-empty and not only whitespace.");
  }
  if (Array.from(text).length > 900) {
    throw new Error("Entry must be at most 900 characters.");
  }
  // writeFileSync adds no newline; reject one in the source text as well.
  if (/[\r\n]$/.test(text)) {
    throw new Error("Entry must not have a trailing newline.");
  }
}

validateText(entry);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
