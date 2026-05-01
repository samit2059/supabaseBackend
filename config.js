// Central configuration for the backend
const dotenv = require('dotenv');
dotenv.config();

module.exports = {
  JWT_SECRET: process.env.JWT_SECRET,
  REACT_APP_API_URL: process.env.REACT_APP_API_URL,
  PORT: process.env.PORT,
  db_username: process.env.db_username,
  db_password: process.env.db_password
};
