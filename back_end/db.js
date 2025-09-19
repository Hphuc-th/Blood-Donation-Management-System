// back_end/db.js
const mysql = require("mysql2/promise");
//import from 'mysql2/promise';
//thư viện typeorm ,frisma ,sequence :sql ( sử dụng sql của libary: typeorm)
//moogoose: thư viện cho mongoose
const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",                 
  database: "blood_donor_system",   
  waitForConnections: true,
  connectionLimit: 10,
});

module.exports = pool;
