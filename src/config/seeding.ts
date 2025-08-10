const { exec } = require('child_process');

export const seedDatabase = () => {
  exec('sequelize db:seed:all', (error, stdout, stderr) => {
    if (error) {
      console.error(`Seeding error: ${error.message}`);
      return;
    }
    if (stderr) {
      console.error(`Seeding stderr: ${stderr}`);
      return;
    }
    console.log(`Seeding stdout: ${stdout}`);
  });
};