const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Organization",
  tableName: "organization",
  columns: {
    orgID: {
      type: Number,
      primary: true,
      generated: true,
    },
    name: { type: String, length: 100, nullable: true },
    address: { type: String, length: 255, nullable: true },
    contactPerson: { type: String, length: 100, nullable: true },
    phone: { type: String, length: 20, nullable: true },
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
