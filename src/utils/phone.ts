/* Phone utilities */

/**
 * Validates a phone number based on a simple regex.
 * @param phoneNumber - The phone number string.
 * @returns True if the phone number is valid, false otherwise.
 */
export function validatePhoneNumber(phoneNumber: string): boolean {
  const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]*$/;
  return phoneRegex.test(phoneNumber);
}

/**
 * Formats a phone number to an international format.
 * @param phoneNumber - The phone number string.
 * @returns The formatted phone number.
 */
export function formatPhoneNumber(phoneNumber: string): string {
  if (!validatePhoneNumber(phoneNumber)) {
    console.error('Invalid phone number format');
    return phoneNumber;
  }
  // Example implementation (actual implementation may vary based on requirements)
  return phoneNumber.replace(/\D/g, '').replace(/^(\d{1,4})(\d{1,3})(\d{3,4})$/, '+$1 $2 $3');
}