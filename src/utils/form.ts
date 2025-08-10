export function validateEmail(email: string): boolean {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(\".+\"))@(([^<>()[\]\\.,;:\s@"]+\.)+[^<>()[\]\\.,;:\s@"]{2,})$/i;
    return re.test(String(email).toLowerCase());
}

export function validateForm(fields: Record<string, any>): boolean {
    for (const [key, value] of Object.entries(fields)) {
        if (!value) {
            console.error(`Field ${key} is empty`);
            return false;
        }
    }
    return true;
}