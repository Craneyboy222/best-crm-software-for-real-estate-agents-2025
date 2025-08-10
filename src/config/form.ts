/* Form configuration */
export const FORM_CONFIG = {
    validation: {
        emailPattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, // Email validation regex
        maxNameLength: 255, // Maximum length for name fields
        minPasswordLength: 8 // Minimum password length
    },
    errorMessages: {
        requiredField: 'This field is required.',
        invalidEmail: 'Please enter a valid email address.',
        passwordTooShort: 'Password must be at least 8 characters long.'
    }
};