export interface User {
    id: number;
    name: string;
    email: string;
    role: 'admin' | 'sales' | 'service';
}

export interface Communication {
    id: number;
    userId: number;
    type: 'email' | 'call' | 'chat';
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