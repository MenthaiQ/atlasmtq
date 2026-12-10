export function maskEmail(email: string): string {
  const [name, domain] = email.split('@')
  if (!name || !domain) return email
  if (name.length <= 4) return `${name[0]}***@${domain}`
  return `${name.slice(0, 2)}${'*'.repeat(name.length - 4)}${name.slice(-2)}@${domain}`
}