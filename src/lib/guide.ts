/*
  Free guide signup. Stub for now: nothing is sent or stored.
  Later this POSTs { email } in the request body to the serverless function,
  which adds the address to the email list (with consent and an unsubscribe link, GDPR).
*/
export async function subscribeToGuide(email: string): Promise<void> {
  void email
  await new Promise((resolve) => setTimeout(resolve, 600))
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}
