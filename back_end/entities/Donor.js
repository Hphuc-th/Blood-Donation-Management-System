const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Donor",
  tableName: "donor",
  columns: {
    donorID: {
      type: Number,
      primary: true,
      generated: true, // AUTO_INCREMENT
    },
    name: { type: String, length: 100, nullable: false },
    cccd: { type: String, length: 20, nullable: true },
    dateOfBirth: { type: "date", nullable: true },
    address: { type: String, length: 255, nullable: true },
    bloodType: { type: String, length: 5, nullable: true },
    height: { type: String, length: 10, nullable: true },
    weight: { type: "float", nullable: true },
    lastDonationDate: { type: "date", nullable: true },
    rhFactor: { type: String, length: 5, nullable: true },
    eligibility: { type: String, length: 50, nullable: true },
  },
  relations: {
    account: {
      target: "Account",
      type: "one-to-one",
      joinColumn: { name: "accountID" },
      onDelete: "SET NULL",
    },
  },
});
