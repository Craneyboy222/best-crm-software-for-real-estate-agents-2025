export function capitalizeFirstLetter(str: string): string {
    try {
        return str.charAt(0).toUpperCase() + str.slice(1);
    } catch (error) {
        console.error('Error capitalizing string:', error);
        return str;
    }
}