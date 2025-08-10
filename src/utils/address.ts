/* Address utilities */

/**
 * Validates an address object.
 * @param address - The address object to validate.
 * @returns True if the address is valid, false otherwise.
 */
export function validateAddress(address: { street: string, city: string, postalCode: string, country: string }): boolean {
  return !!address.street && !!address.city && !!address.postalCode && !!address.country;
}

/**
 * Formats an address object into a single-line string.
 * @param address - The address object.
 * @returns The formatted address string.
 */
export function formatAddress(address: { street: string, city: string, postalCode: string, country: string }): string {
  if (!validateAddress(address)) {
    console.error('Invalid address');
    return '';
  }
  return `${address.street}, ${address.city}, ${address.postalCode}, ${address.country}`;
}