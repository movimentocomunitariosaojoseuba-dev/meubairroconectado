export function cleanPhone(value: string) {
  return value.replace(/\D/g, "");
}

export function isValidBrazilianMobile(value: string) {
  const phone = cleanPhone(value);
  return phone.length === 11 && phone[2] === "9";
}

export function formatBrazilianPhone(value: string) {
  const phone = cleanPhone(value).slice(0, 11);
  if (phone.length <= 2) return phone;
  if (phone.length <= 7) return `(${phone.slice(0, 2)}) ${phone.slice(2)}`;
  return `(${phone.slice(0, 2)}) ${phone.slice(2, 7)}-${phone.slice(7)}`;
}

export function makeWhatsappLink(phone: string, message: string) {
  const cleaned = cleanPhone(phone);
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/55${cleaned}?text=${encodedMessage}`;
}
