export const createTestUser = async ({ client, name, email, role }) => {
  const res = await client.query('INSERT INTO Users (name, email, role) VALUES ($1, $2, $3) RETURNING *', [name, email, role]);
  return res.rows[0];
};

// Additional helper functions...
