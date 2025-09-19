// back_end/models/userModel.js
const db = require("../db");

/**
 * Tìm user theo userName
 * @returns rows[]
 */
async function findByUsernameAsync(userName) {
  const [rows] = await db.query(
    "SELECT accountID, userName, passWord, role, status FROM ACCOUNT WHERE userName = ?",
    [userName]
  );
  return rows;
}

/**
 * Thêm user vào ACCOUNT
 */
async function insertUserAsync(accountID, userName, hashedPassword, role) {
  const [result] = await db.query(
    "INSERT INTO ACCOUNT (accountID, userName, passWord, role, status) VALUES (?, ?, ?, ?, 'active')",
    [accountID, userName, hashedPassword, role]
  );
  return result;
}

module.exports = {
  findByUsernameAsync,
  insertUserAsync,
};
