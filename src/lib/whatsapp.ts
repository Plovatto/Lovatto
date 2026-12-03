export function whatsappUrl(phone: string, message?: string): string {
  const url = new URL(`https://wa.me/${phone.replace(/\D/g, '')}`)
  const text = message?.trim()

  if (text) {
    url.searchParams.set('text', text)
  }

  return url.toString()
}
