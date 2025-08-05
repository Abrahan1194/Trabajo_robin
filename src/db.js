// Instalar con: npm install pg
const { Pool: query } = require('pg');

const pool = new query({
  user: 'postgres',
  host: 'localhost',
  database: 'vetpharma_db',
  password: 'password',
  port: 7654,
});

module.exports = {
  query: (text, params) => pool.query(text, params),
};