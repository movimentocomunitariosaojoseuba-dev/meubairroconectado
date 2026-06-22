export function buildVcf(name: string, phone: string, note?: string) {
  const safeName = name.replace(/\n/g, " ").trim();
  const safeNote = note?.replace(/\n/g, " ").trim();
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${safeName}`,
    `TEL;TYPE=CELL:+55${phone}`,
    safeNote ? `NOTE:${safeNote}` : "",
    "END:VCARD"
  ]
    .filter(Boolean)
    .join("\n");
}
