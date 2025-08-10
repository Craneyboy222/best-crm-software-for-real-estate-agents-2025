/* TypeScript types */
export type UserRole = 'admin' | 'sales' | 'service';
export type CommunicationType = 'email' | 'call' | 'chat';
export interface User {
    id: number;
    name: string;
    email: string;
    role: UserRole;
}
export interface Communication {
    id: number;
    userId: number;
    type: CommunicationType;
    timestamp: Date;
}
export interface Pricing {
    id: number;
    serviceType: string;
    price: number;
    communicationVolume: number;
}
export interface Transaction {
    id: number;
    userId: number;
    serviceId: number;
    amount: number;
    transactionDate: Date;
}