/* eslint-disable no-console */
const fs = require('fs');
const path = require('path');
const pool = require('./pool');

async function run() {
  const migrationsDir = path.join(__dirname, '../../migrations');
  const files = fs
    .readdirSync(migrationsDir)
    .filter((file) => file.endsWith('.sql'))
    .sort();

  for (const file of files) {
    const filePath = path.join(migrationsDir, file);
    const sql = fs.readFileSync(filePath, 'utf-8');
    console.log(`Running migration: ${file}`);
    await pool.query(sql);
  }

  await pool.query('SELECT NOW()');
  await pool.query('SELECT 1');
  console.log('Migrations completed');
  process.exit(0);
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});

