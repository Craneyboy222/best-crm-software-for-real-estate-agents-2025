ALTER TABLE Transactions ADD CONSTRAINT fk_service FOREIGN KEY (serviceId) REFERENCES Pricing(id);
ALTER TABLE Communications ADD CONSTRAINT chk_type CHECK (type IN ('email', 'call', 'chat'));
ALTER TABLE Users ADD CONSTRAINT chk_role CHECK (role IN ('admin', 'sales', 'service'));