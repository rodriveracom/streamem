export const records = [
  {
    title: "Set the ink drying interval",
    type: "Decision",
    date: "2026-04-18",
    content:
      "Allow twelve hours between the first and second ink passes on uncoated stock.",
    path: "print/decisions.md",
    line: 18,
  },
  {
    title: "Compare paper grain directions",
    type: "Field note",
    date: "2026-04-15",
    content:
      "Sheets folded parallel to the grain held a sharper crease in the pocket edition.",
    path: "binding/trials.md",
    line: 42,
  },
  {
    title: "Approve the spring atlas proof",
    type: "Milestone",
    date: "2026-04-09",
    content:
      "The two-color atlas proof passed registration checks on all eight map plates.",
    path: "atlas/proofs.md",
    line: 27,
  },
  {
    title: "Keep a reference swatch",
    type: "Decision",
    date: "2026-03-26",
    content:
      "File one labeled swatch from every pigment batch alongside the press log.",
    path: "print/materials.md",
    line: 11,
  },
];

export function searchRecords(query: string) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return records.filter((record) => {
    const text = Object.values(record).join(" ").toLowerCase();
    return terms.every((term) => text.includes(term));
  });
}
