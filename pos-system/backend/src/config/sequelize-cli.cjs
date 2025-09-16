require('dotenv').config();

module.exports = {
  development: {
    username: process.env.DB_USER || 'pos_user',
    password: process.env.DB_PASSWORD || 'pos_pass',
    database: process.env.DB_NAME || 'pos_system',
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    dialect: 'mysql',
    timezone: '+00:00'
  },
  test: {
    username: process.env.DB_USER || 'pos_user',
    password: process.env.DB_PASSWORD || 'pos_pass',
    database: (process.env.DB_NAME || 'pos_system') + '_test',
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    dialect: 'mysql',
    timezone: '+00:00'
  },
  production: {
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    dialect: 'mysql',
    timezone: '+00:00'
  }
};


