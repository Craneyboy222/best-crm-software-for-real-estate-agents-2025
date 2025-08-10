export function formatPhoneNumber(phoneNumber: string): string {
    try {
        const cleaned = ('' + phoneNumber).replace(/\D/g, '');
        const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
        if (match) {
            return `(${match[1]}) ${match[2]}-${match[3]}`;
        }
        return phoneNumber;
    } catch (error) {
        console.error('Error formatting phone number:', error);
        return phoneNumber;
    }
}