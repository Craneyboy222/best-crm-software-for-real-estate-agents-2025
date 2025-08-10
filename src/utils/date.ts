import { format, parseISO } from 'date-fns';

export function formatDate(date: Date | string, formatStr: string): string {
    try {
        const parsedDate = typeof date === 'string' ? parseISO(date) : date;
        return format(parsedDate, formatStr);
    } catch (error) {
        console.error('Error formatting date:', error);
        return '';
    }
}