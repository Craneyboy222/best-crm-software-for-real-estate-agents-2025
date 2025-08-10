export function uniqueArray<T>(arr: T[]): T[] {
    try {
        return Array.from(new Set(arr));
    } catch (error) {
        console.error('Error getting unique array:', error);
        return arr;
    }
}