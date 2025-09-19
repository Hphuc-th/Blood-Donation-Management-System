// entities/Staff.js (CommonJS)
const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Staff",
  tableName: "staff",
  columns: {
    staffID:     { type: Number, primary: true, generated: true },
    name:        { type: String, length: 100, nullable: true },
    cccd:        { type: String, length: 20,  nullable: true },
    dateOfBirth: { type: "date",              nullable: true },
    address:     { type: String, length: 255, nullable: true },
    status:      { type: String, length: 50,  nullable: true },
  },
  relations: {
    // staff.accountID -> account.accountID  (OneToOne, owning side)
    account: {
      target: "Account",
      type: "one-to-one",
      joinColumn: { name: "accountID" },
      onDelete: "SET NULL",
    },
    
    // staff.bankID -> blood_bank.bankID  (ManyToOne)
    bloodBank: {
      target: "BloodBank",
      type: "many-to-one",
      joinColumn: { name: "bankID" },
      onDelete: "SET NULL",
    },
  },
});
