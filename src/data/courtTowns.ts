// Turns a court's official municipality list into short town names for page titles.
//
// The source strings carry ward and precinct detail in parentheses, which itself contains
// commas ("Ridley Township (Wards 1, 2, 3)"), so parentheses are removed before splitting.
// "Township" and "Borough" are dropped for brevity unless the same county has two different
// municipalities with the same name (Bristol, Doylestown, Newtown...), where they stay.

import type { Court } from "./counties";

// Names that read as something else without "Township": a common noun, or the county itself.
const KEEP_KIND = new Set(["Falls", "Montgomery"]);

type Town = { base: string; kind: string };

function parse(list: string): Town[] {
  return list
    .replace(/\([^)]*\)/g, "")
    .split(",")
    .map((s) => s.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .map((s) => {
      const of = s.match(/^(Borough|City) of (.+)$/);
      if (of) return { base: of[2], kind: of[1] };
      const suffix = s.match(/^(.+) (Township|Borough|City)$/);
      if (suffix) return { base: suffix[1], kind: suffix[2] };
      return { base: s, kind: "" };
    });
}

export function municipalityCount(court: Court): number {
  return court.townships ? parse(court.townships).length : 0;
}

export function townNames(court: Court, allCourts: Court[]): string[] {
  if (!court.townships) return [court.cityStateZip.split(",")[0]];
  const kinds = new Map<string, Set<string>>();
  for (const c of allCourts) {
    for (const t of c.townships ? parse(c.townships) : []) {
      if (!kinds.has(t.base)) kinds.set(t.base, new Set());
      kinds.get(t.base)!.add(t.kind);
    }
  }
  const office = court.cityStateZip.split(",")[0];
  const towns = parse(court.townships);
  // The town the court sits in is the one people search for, so it leads when it is served.
  const ordered = [...towns.filter((t) => t.base === office), ...towns.filter((t) => t.base !== office)];
  return ordered.map((t) =>
    (kinds.get(t.base)?.size ?? 0) > 1 || KEEP_KIND.has(t.base) ? `${t.base} ${t.kind}`.trim() : t.base
  );
}

// "A, B & C", or "A, B & more" when the full list would run past maxChars.
export function townList(names: string[], maxChars: number): string {
  const join = (n: string[]) =>
    n.length < 2 ? n.join("") : `${n.slice(0, -1).join(", ")} & ${n[n.length - 1]}`;
  if (join(names).length <= maxChars) return join(names);
  let keep = 1;
  while (keep < names.length && `${names.slice(0, keep + 1).join(", ")} & more`.length <= maxChars) keep++;
  return `${names.slice(0, keep).join(", ")} & more`;
}
