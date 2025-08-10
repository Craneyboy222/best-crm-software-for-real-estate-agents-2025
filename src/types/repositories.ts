import { User, Communication, Pricing, Transaction } from './models';

export interface UserRepository {
  getAllUsers(): Promise<User[]>;
  getUserById(id: number): Promise<User | null>;
  createUser(user: Partial<User>): Promise<User>;
}

export interface CommunicationRepository {
  getAllCommunications(): Promise<Communication[]>;
  logCommunication(comm: Partial<Communication>): Promise<Communication>;
}

export interface PricingRepository {
  getPricing(): Promise<Pricing[]>;
  updatePricing(pricing: Partial<Pricing>): Promise<Pricing>;
}

export interface TransactionRepository {
  getAllTransactions(): Promise<Transaction[]>;
  logTransaction(transaction: Partial<Transaction>): Promise<Transaction>;
}