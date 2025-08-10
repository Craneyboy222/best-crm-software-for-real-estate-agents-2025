CREATE INDEX idx_users_email ON Users(email);
CREATE INDEX idx_communications_userId ON Communications(userId);
CREATE INDEX idx_pricing_serviceType ON Pricing(serviceType);
CREATE INDEX idx_transactions_userId ON Transactions(userId);